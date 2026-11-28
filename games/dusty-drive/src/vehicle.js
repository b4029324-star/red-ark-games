import * as CANNON from 'cannon-es';

export const CHASSIS_HALF = [0.92, 0.34, 2.02];
export const WHEEL_RADIUS = 0.4;
export const CHASSIS_MASS = 950;

// The shell waits at the kerb outside the garage, nose down the road.
export const CAR_START = { x: -3.6, y: 0.98, z: 3.2 };

// Local mount points. The car model faces -Z, so negative Z is the front axle.
export const WHEEL_MOUNTS = [
  { key: 'wheelFL', x: -0.86, y: -0.28, z: -1.32, front: true },
  { key: 'wheelFR', x: 0.86, y: -0.28, z: -1.32, front: true },
  { key: 'wheelRL', x: -0.86, y: -0.28, z: 1.34, front: false },
  { key: 'wheelRR', x: 0.86, y: -0.28, z: 1.34, front: false },
];

export function createChassisBody(position, quaternion, mass = 0) {
  const shape = new CANNON.Box(new CANNON.Vec3(...CHASSIS_HALF));
  const body = new CANNON.Body({
    mass,
    shape,
    position: new CANNON.Vec3(position.x, position.y, position.z),
    material: new CANNON.Material({ friction: 0.5, restitution: 0.05 }),
  });
  if (quaternion) body.quaternion.copy(quaternion);
  body.angularDamping = 0.35;
  body.linearDamping = 0.02;
  body.allowSleep = false;
  return body;
}

export function createVehicle(world, chassisBody) {
  const vehicle = new CANNON.RaycastVehicle({
    chassisBody,
    indexRightAxis: 0,
    indexUpAxis: 1,
    indexForwardAxis: 2,
  });

  const opts = {
    radius: WHEEL_RADIUS,
    directionLocal: new CANNON.Vec3(0, -1, 0),
    axleLocal: new CANNON.Vec3(1, 0, 0),
    suspensionStiffness: 34,
    suspensionRestLength: 0.3,
    frictionSlip: 3.4,
    dampingRelaxation: 2.4,
    dampingCompression: 4.4,
    maxSuspensionForce: 100000,
    rollInfluence: 0.02,
    customSlidingRotationalSpeed: -30,
    useCustomSlidingRotationalSpeed: true,
    chassisConnectionPointLocal: new CANNON.Vec3(),
    isFrontWheel: false,
  };

  for (const m of WHEEL_MOUNTS) {
    opts.chassisConnectionPointLocal = new CANNON.Vec3(m.x, m.y, m.z);
    opts.isFrontWheel = m.front;
    vehicle.addWheel(opts);
  }

  return vehicle;
}

// Engine force sign: positive drives toward the car's local -Z (the way the body faces).
// Braking is applied at the centre of mass, not at the contact patches: cannon's
// raycast vehicle nose-dives and launches off the ground when a big brake impulse
// lands at the wheels.
export function applyDrive(vehicle, { throttle, brake, steer, speed, maxForce = 2400, dt = 1 / 60, topSpeed = 27 }) {
  const body = vehicle.chassisBody;
  const rear = [2, 3];
  for (let i = 0; i < 4; i++) {
    const isRear = rear.includes(i);
    let force = 0;
    if (throttle > 0) force = maxForce * throttle * (isRear ? 1 : 0.65);
    else if (throttle < 0) force = maxForce * 0.55 * throttle * (isRear ? 1 : 0.65);
    if (speed > topSpeed && force > 0) force = 0;
    vehicle.applyEngineForce(force, i);
    // Small wheel brake only spins the wheels down; the deceleration itself is central.
    const b = brake > 0 ? 30 : Math.abs(throttle) < 0.02 ? 8 : 0;
    vehicle.setBrake(b, i);
  }

  const v = body.velocity;
  const len = Math.hypot(v.x, v.z);
  const decel = brake > 0 ? 9 * brake : Math.abs(throttle) < 0.02 ? 1.1 : 0;
  if (len > 1e-4 && decel > 0) {
    const dec = Math.min(len, decel * dt);
    v.x -= (v.x / len) * dec;
    v.z -= (v.z / len) * dec;
  }

  const steerLimit = 0.52 / (1 + Math.abs(speed) * 0.055);
  const s = steer * steerLimit;
  vehicle.setSteeringValue(s, 0);
  vehicle.setSteeringValue(s, 1);
}

// Raycast vehicles tend to nose-dive and flip under hard braking; an upright
// torque plus angular damping keeps the chassis level without feeling rigid.
export function stabilizeVehicle(body, strength = 32000, damping = 6500) {
  const up = body.quaternion.vmult(new CANNON.Vec3(0, 1, 0));
  const torque = up.cross(new CANNON.Vec3(0, 1, 0));
  const av = body.angularVelocity;
  body.torque.x += torque.x * strength - av.x * damping;
  body.torque.z += torque.z * strength - av.z * damping;
}
