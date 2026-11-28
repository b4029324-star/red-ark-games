/* DOM heads-up display. */

const $ = (id) => document.getElementById(id);

const P_MIN = -0.4;
const P_MAX = 1.7;

export class HUD {
  constructor() {
    this.vName = $('vName');
    this.vClass = $('vClass');
    this.score = $('score');
    this.best = $('best');
    this.combo = $('combo');
    this.comboMult = $('comboMult');
    this.comboBar = $('comboBar');
    this.speed = $('speed');
    this.rpm = $('rpmFill');
    this.surface = $('surface');
    this.gearInd = $('gearInd');
    this.needle = $('balNeedle');
    this.wheelieBadge = $('wheelieBadge');
    this.airBadge = $('airBadge');
    this.scrape = $('scrape');
    this.feed = $('feed');
    this.toastEl = $('toast');
    this.camMode = $('camMode');
    this.zone = document.querySelector('.bal-zone');
    this._score = -1;
    this._mult = -1;
    this._toastT = 0;

    const zl = ((0.35 - P_MIN) / (P_MAX - P_MIN)) * 100;
    const zw = ((1.2 - 0.35) / (P_MAX - P_MIN)) * 100;
    if (this.zone) { this.zone.style.left = zl + '%'; this.zone.style.width = zw + '%'; }
  }

  setVehicle(spec) {
    this.vName.textContent = spec.name;
    this.vClass.textContent = `${spec.className || 'Off-Road'} · ${spec.engine.type === 'ev' ? 'Electric' : spec.engine.type === '2t' ? '2-Stroke' : '4-Stroke'}`;
  }

  setCam(name) { this.camMode.textContent = name; }

  update(dt, vp, tricks) {
    const kmh = Math.round(Math.abs(vp.forwardSpeed) * 3.6);
    if (kmh !== this._score) { this.speed.textContent = kmh; this._score = kmh; }
    const e = vp.spec.engine;
    const r = Math.min(1, vp.rpm / e.maxRpm);
    this.rpm.style.width = (r * 100).toFixed(0) + '%';
    this.surface.textContent = (vp.surfaceInfo && vp.surfaceInfo.name ? vp.surfaceInfo.name : 'DIRT').toUpperCase();
    this.gearInd.textContent = vp.crashed ? '—' : vp.wheelie ? 'WHEELIE' : vp.grounded ? 'GRIP' : 'AIR';

    const p = vp.pitch;
    const t = Math.max(0, Math.min(1, (p - P_MIN) / (P_MAX - P_MIN)));
    this.needle.style.left = (t * 100).toFixed(1) + '%';
    const hot = p > 1.25 || p < 0.05;
    const good = p > 0.35 && p < 1.2 && vp.wheelie;
    this.needle.classList.toggle('hot', hot);
    this.needle.classList.toggle('good', good);

    this.wheelieBadge.classList.toggle('hidden', !vp.wheelie || vp.crashed);
    if (vp.wheelie) this.wheelieBadge.innerHTML = `WHEELIE <b>${vp.wheelieTime.toFixed(1)}</b>s · ${vp.wheelieDist.toFixed(0)}m`;
    this.scrape.classList.toggle('hidden', !(vp.wheelie && p > 1.22));

    const air = !vp.grounded && vp.airTime > 0.3 && !vp.crashed;
    this.airBadge.classList.toggle('hidden', !air);
    if (air) this.airBadge.innerHTML = `AIR <b>${vp.airTime.toFixed(2)}</b>s`;

    const s = Math.round(tricks.score);
    if (s !== this._scoreScore) { this.score.textContent = s.toLocaleString(); this._scoreScore = s; }
    this.best.textContent = `BEST COMBO x${tricks.bestCombo.toFixed(1)}`;
    const m = tricks.mult;
    if (Math.abs(m - this._mult) > 0.001) {
      this.comboMult.textContent = 'x' + m.toFixed(1);
      this._mult = m;
    }
    this.combo.classList.toggle('on', m > 1.05);
    this.comboBar.style.setProperty('--w', Math.max(0, Math.min(1, tricks.comboTimer / 3.2)) * 100 + '%');

    if (this._toastT > 0) {
      this._toastT -= dt;
      if (this._toastT <= 0) this.toastEl.classList.add('hidden');
    }
  }

  popup(text, cls = '', sub = '') {
    const d = document.createElement('div');
    d.className = 'pop ' + cls;
    d.innerHTML = sub ? `${text} <span class="pts">+${sub}</span>` : text;
    this.feed.appendChild(d);
    setTimeout(() => d.remove(), 2100);
    while (this.feed.children.length > 5) this.feed.firstChild.remove();
  }

  toast(text, secs = 2.2) {
    this.toastEl.textContent = text;
    this.toastEl.classList.remove('hidden');
    this._toastT = secs;
  }
}
