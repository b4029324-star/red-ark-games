/* Trick recognition, combo multiplier, landing scoring. */

export const TRICKS = {
  nac: { name: 'Nac-Nac', pose: 'nac-nac', points: 900, key: '1' },
  superman: { name: 'Superman', pose: 'superman', points: 1400, key: '2' },
  heelclicker: { name: 'Heelclicker', pose: 'heelclicker', points: 1100, key: '3' },
  nohander: { name: 'No-Hander', pose: 'no-hander', points: 750, key: '4' },
  onehander: { name: 'One-Hander', pose: 'one-hander', points: 500, key: '5' },
};

export const TRICK_ORDER = ['nac', 'superman', 'heelclicker', 'nohander', 'onehander'];

export class TrickSystem {
  constructor(audio) {
    this.audio = audio;
    this.reset();
  }

  reset() {
    this.score = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.bestCombo = 1;
    this.prevPitch = null;
    this.flipAcc = 0;
    this.wasAir = false;
    this.airTime = 0;
    this.maxRoll = 0;
    this.holdT = 0;
    this.holdName = null;
    this.awarded = new Set();
    this.airStartY = 0;
    this.pendingWheelie = 0;
    this.wheeliePose = false;
    this.lastTrick = null;
    this.trickCount = 0;
    this.bestAir = 0;
  }

  get mult() { return Math.min(10, this.combo); }

  addPoints(base, label, events) {
    const pts = Math.round(base * this.mult);
    this.score += pts;
    this.combo = Math.min(10, this.combo + 0.25);
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    this.comboTimer = 3.2;
    if (events) events.push({ type: 'score', label, points: pts, mult: this.mult });
    return pts;
  }

  award(name, events) {
    const t = TRICKS[name];
    if (!t || this.awarded.has(name)) return;
    this.awarded.add(name);
    this.trickCount++;
    // only the trick event feeds the HUD: passing `events` to addPoints too
    // printed every trick twice in the feed
    const pts = this.addPoints(t.points, t.name, null);
    this.lastTrick = t.name;
    events.push({ type: 'trick', name: t.name, points: pts });
    if (this.audio) this.audio.score(this.trickCount);
  }

  update(dt, vp, input, events) {
    // continuous flip tracking (pitch wraps at +-PI)
    if (this.prevPitch === null) this.prevPitch = vp.pitch;
    let d = vp.pitch - this.prevPitch;
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    this.prevPitch = vp.pitch;

    const air = !vp.grounded;
    if (air) {
      this.flipAcc += d;
      this.airTime += dt;
      this.maxRoll = Math.max(this.maxRoll, Math.abs(vp.roll));
      this.bestAir = Math.max(this.bestAir, this.airTime);
    } else if (this.wasAir) {
      // landing evaluation
      const land = vp.lastLanding;
      const clean = land && land.quality !== 'bad' && !vp.crashed;
      const flips = Math.abs(this.flipAcc) / (Math.PI * 2);
      if (flips > 0.82 && clean) {
        const dir = this.flipAcc > 0 ? 'backflip' : 'frontflip';
        const n = flips > 1.75 ? 2 : 1;
        const nm = (n > 1 ? 'Double ' : '') + (dir === 'backflip' ? 'Backflip' : 'Frontflip');
        const pts = this.addPoints((dir === 'backflip' ? 2200 : 2600) * n, nm, events);
        events.push({ type: 'trick', name: nm, points: pts });
        if (this.audio) this.audio.score(6);
      }
      if (this.maxRoll > 0.85 && clean && this.airTime > 0.45) {
        const pts = this.addPoints(700, 'Whip', events);
        events.push({ type: 'trick', name: 'Whip', points: pts });
      }
      if (this.airTime > 0.5) {
        const base = Math.pow(this.airTime, 1.4) * 110;
        if (clean) this.addPoints(base, this.airTime > 1.6 ? 'Big Air' : 'Air', events);
      }
      if (land) events.push({ type: 'landing', quality: land.quality, impact: land.impact, airTime: this.airTime });
      if (vp.crashed && !this._crashedHandled) {
        this._crashedHandled = true;
        this.bail(vp.crashReason, events);
      }
      this.flipAcc = 0;
      this.airTime = 0;
      this.maxRoll = 0;
      this.awarded.clear();
      this.holdT = 0;
      this.holdName = null;
      this.wheeliePose = false;
    }
    this.wasAir = air;

    // pose tricks
    const trickName = input.trick;
    if (trickName && (air || (vp.wheelie && trickName === 'onehander'))) {
      if (this.holdName !== trickName) { this.holdName = trickName; this.holdT = 0; }
      this.holdT += dt;
      if (this.holdT > 0.28 && air) this.award(trickName, events);
      if (this.holdT > 0.55 && !air && vp.wheelie) {
        this.award(trickName, events);
        this.wheeliePose = true;
      }
    } else {
      this.holdName = null;
      this.holdT = 0;
    }

    // wheelie scoring
    if (vp.wheelie && !vp.crashed) {
      const balance = vp.pitch > 0.35 && vp.pitch < 1.2;
      const rate = balance ? 70 : 25;
      this.pendingWheelie += rate * dt * this.mult;
      if (this.pendingWheelie >= 100) {
        const chunk = Math.floor(this.pendingWheelie / 100) * 100;
        this.pendingWheelie -= chunk;
        this.score += chunk;
        this.comboTimer = 3.2;
        this.combo = Math.min(10, this.combo + 0.08);
        events.push({ type: 'score', label: 'Wheelie', points: chunk, mult: this.mult });
      }
    } else {
      this.pendingWheelie = 0;
    }

    // drift scoring
    if (vp.grounded && !vp.crashed && Math.abs(vp.lateralSpeed) > 3.6 && vp.speed > 6) {
      this.pendingWheelie += Math.abs(vp.lateralSpeed) * 9 * dt * this.mult;
      if (this.pendingWheelie >= 100) {
        const chunk = Math.floor(this.pendingWheelie / 100) * 100;
        this.pendingWheelie -= chunk;
        this.score += chunk;
        this.combo = Math.min(10, this.combo + 0.06);
        this.comboTimer = 3.2;
        events.push({ type: 'score', label: 'Drift', points: chunk, mult: this.mult });
      }
    }

    // combo decay
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.combo = 1;
        events.push({ type: 'combo', mult: 1 });
      }
    }
    if (vp.crashed && !this._crashedHandled) {
      this._crashedHandled = true;
      this.bail(vp.crashReason, events);
    }
    if (!vp.crashed) this._crashedHandled = false;
    return events;
  }

  bail(reason, events) {
    if (this.combo > 1.05) events.push({ type: 'bail', reason, lost: this.mult });
    this.combo = 1;
    this.comboTimer = 0;
    this.pendingWheelie = 0;
    this.awarded.clear();
    this.flipAcc = 0;
    if (this.audio) this.audio.crash();
  }
}
