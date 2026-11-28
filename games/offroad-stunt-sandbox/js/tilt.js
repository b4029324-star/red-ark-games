// Device tilt -> steering. Turning the phone like a steering wheel (rolling it
// about the axis that points out of the screen) steers the bike.
//
// Gravity in the device frame only depends on beta/gamma, so the roll angle is
// independent of how the screen is rotated. The pose the player holds when tilt
// is switched on becomes the neutral point, which is why no screen-angle maths
// is needed and why the reference survives portrait or landscape.

const DEG = Math.PI / 180;
const wrap180 = (d) => ((d + 540) % 360) - 180;

// Unit gravity vector in device coordinates (+X right, +Y up, +Z out of screen).
export function gravityInDevice(betaDeg, gammaDeg) {
  const b = betaDeg * DEG;
  const g = gammaDeg * DEG;
  return {
    x: Math.sin(g) * Math.cos(b),
    y: -Math.sin(b),
    z: -Math.cos(b) * Math.cos(g),
  };
}

// Degrees the screen is rolled away from level, positive when the right edge is
// down. Returns null while the phone lies nearly flat (the angle is meaningless).
export function rollDegrees(betaDeg, gammaDeg) {
  if (!Number.isFinite(betaDeg) || !Number.isFinite(gammaDeg)) return null;
  const g = gravityInDevice(betaDeg, gammaDeg);
  if (Math.hypot(g.x, g.y) < 0.25) return null;
  return Math.atan2(g.x, -g.y) / DEG;
}

// Roll (relative to the calibrated zero) to steering lock, with a soft deadzone.
export function steerFromRoll(roll, zero, deadzone = 3, range = 22) {
  if (roll == null || zero == null) return 0;
  const d = wrap180(roll - zero);
  const a = Math.abs(d);
  if (a <= deadzone) return 0;
  const span = Math.max(1, range - deadzone);
  const t = Math.min(1, (a - deadzone) / span);
  return Math.sign(d) * t * t * (3 - 2 * t); // soft start, full lock at range
}

export class TiltSteering {
  constructor({ deadzone = 3, range = 22, smooth = 14 } = {}) {
    this.deadzone = deadzone;
    this.range = range;
    this.smooth = smooth;
    this.enabled = false;
    this.zero = null;
    this.roll = null;
    this.raw = 0;
    this.cur = 0;
    this.samples = 0;
  }

  setEnabled(on) {
    this.enabled = !!on;
    this.cur = 0;
    this.raw = 0;
    if (on) this.calibrate();
  }

  // The next valid reading becomes neutral: the player holds the phone the way
  // they ride and presses TILT (or turns the screen, which calls this again).
  calibrate() {
    this.zero = null;
    this.raw = 0;
    this.cur = 0;
  }

  sample(beta, gamma) {
    const r = rollDegrees(beta, gamma);
    if (r == null) return;
    this.roll = r;
    this.samples += 1;
    if (this.zero == null) {
      this.zero = r;
      this.raw = 0;
      return;
    }
    this.raw = steerFromRoll(r, this.zero, this.deadzone, this.range);
  }

  update(dt) {
    this.cur += (this.raw - this.cur) * Math.min(1, dt * this.smooth);
    if (Math.abs(this.cur) < 1e-3) this.cur = 0;
  }

  value() {
    return this.enabled ? this.cur : 0;
  }
}
