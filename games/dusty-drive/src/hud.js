import { clamp } from './util.js';

const $ = (id) => document.getElementById(id);

export class HUD {
  constructor() {
    this.root = $('hud');
    this.promptEl = $('prompt');
    this.cross = $('crosshair');
    this.weldEl = $('weld');
    this.weldArc = $('weldArc');
    this.weldTxt = $('weldTxt');
    this.toasts = $('toasts');
    this.circ = 2 * Math.PI * 36;
    this.lastPrompt = null;
    this.partDots = $('partDots');
    this.dots = [];
    for (let i = 0; i < 15; i++) {
      const s = document.createElement('span');
      this.partDots.appendChild(s);
      this.dots.push(s);
    }
  }

  show() { this.root.classList.remove('hidden'); }

  setPrompt(html, cls = '') {
    if (html === this.lastPrompt) return;
    this.lastPrompt = html;
    if (!html) {
      this.promptEl.classList.remove('show');
      return;
    }
    this.promptEl.innerHTML = html;
    this.promptEl.className = 'show ' + cls;
  }

  setCrosshair(mode) {
    this.cross.className = mode || '';
  }

  showWeld(progress, label) {
    if (progress === null) {
      this.weldEl.classList.remove('show');
      return;
    }
    this.weldEl.classList.add('show');
    this.weldArc.style.strokeDashoffset = String(this.circ * (1 - clamp(progress, 0, 1)));
    this.weldTxt.textContent = label;
  }

  toast(msg, kind = '') {
    const el = document.createElement('div');
    el.className = 'toast ' + kind;
    el.textContent = msg;
    this.toasts.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .4s, transform .4s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      setTimeout(() => el.remove(), 420);
    }, 2400);
    while (this.toasts.children.length > 4) this.toasts.firstChild.remove();
  }

  bar(id, val, max = 100) {
    const el = $(id);
    if (el) el.firstElementChild.style.width = clamp((val / max) * 100, 0, 100) + '%';
  }

  // Red vignette for bites; 0 fades it out.
  hurt(v) {
    const el = $('hurt');
    if (!el) return;
    el.classList.toggle('on', v > 0);
  }

  update(s) {
    $('distVal').textContent = Math.round(s.distance) + ' m';
    $('mileVal').textContent = String(s.miles || 0);
    $('scrapVal').textContent = String(s.scrap || 0);
    const u = s.upg || {};
    for (const [key, id] of [['engine', 'upgEngine'], ['tyres', 'upgTyres'], ['tank', 'upgTank'], ['cooling', 'upgCooling']]) {
      const el = $(id);
      if (!el) continue;
      const lv = u[key] || 0;
      el.className = 'u' + (lv ? ' l' + lv : '');
    }
    $('partsVal').textContent = `${s.weldedCount}/${s.totalMounts}`;
    $('hintVal').textContent = s.hint;
    $('vHealth').textContent = Math.round(s.health);
    $('vHunger').textContent = Math.round(s.hunger);
    $('vThirst').textContent = Math.round(s.thirst);
    this.bar('hHealth', s.health);
    this.bar('hHunger', s.hunger);
    this.bar('hThirst', s.thirst);
    $('vFuel').textContent = Math.round(s.fuel) + '%';
    $('vOil').textContent = Math.round(s.oil) + '%';
    $('vCoolant').textContent = Math.round(s.coolant) + '%';
    $('vHeat').textContent = Math.round(s.heat) + '%';
    this.bar('hFuel', s.fuel);
    this.bar('hOil', s.oil);
    this.bar('hCoolant', s.coolant);
    this.bar('hHeat', s.heat);
    $('carState').textContent = s.carState;
    for (let i = 0; i < this.dots.length; i++) {
      this.dots[i].classList.toggle('on', i < s.weldedCount);
    }
    const spd = $('speedo');
    if (s.driving) {
      spd.classList.add('show');
      $('spdVal').textContent = Math.round(s.speedKmh);
      $('gearVal').textContent = s.gear;
    } else {
      spd.classList.remove('show');
    }
  }

  screen(name) {
    const screens = $('screens');
    $('titleCard').classList.toggle('hidden', name !== 'title');
    $('pauseCard').classList.toggle('hidden', name !== 'pause');
    screens.classList.toggle('hidden', name === 'none');
  }

  hideLoading() {
    const l = $('loading');
    if (l) l.remove();
  }

  error(msg) {
    const e = $('err');
    e.classList.remove('hidden');
    e.textContent = msg;
  }
}
