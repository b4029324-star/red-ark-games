import { faceTexture } from './textures.js';

const $ = (id) => document.getElementById(id);

export class UI {
  constructor() {
    this.hud = $('hud');
    this.objective = $('objective');
    this.objectiveSub = $('objective-sub');
    this.keysRow = $('keys-row');
    this.staminaFill = $('stamina-fill');
    this.batteryFill = $('battery-fill');
    this.batteryText = $('battery-text');
    this.flashState = $('flash-state');
    this.promptEl = $('interact-prompt');
    this.promptText = this.promptEl.querySelector('span');
    this.messageEl = $('message');
    this.subtitleEl = $('subtitle');
    this.crosshair = $('crosshair');
    this.bloodVignette = $('blood-vignette');
    this.clownWarning = $('clown-warning');
    this.roomLabel = $('room-label');
    this.startScreen = $('start-screen');
    this.pauseScreen = $('pause-screen');
    this.endScreen = $('end-screen');
    this.scareScreen = $('scare-screen');
    this.scareCanvas = $('scare-canvas');
    this.loading = $('loading');
    this.flashEl = $('flash');
    this.gateFlashEl = $('gate-flash');
    this.msgTimer = null;
    this.lastFlash = null;
    this.keySlots = [];
    for (let i = 0; i < 5; i++) {
      const d = document.createElement('div');
      d.className = 'key-slot';
      this.keysRow.appendChild(d);
      this.keySlots.push(d);
    }
    this.drawScareFace();
  }

  drawScareFace() {
    const c = this.scareCanvas;
    const ctx = c.getContext('2d');
    const W = c.width, H = c.height;
    ctx.fillStyle = '#050203'; ctx.fillRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 620);
    bg.addColorStop(0, '#3a0507'); bg.addColorStop(0.55, '#120203'); bg.addColorStop(1, '#000');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // head shape / face paint
    ctx.save();
    ctx.translate(W / 2, H * 0.52);
    ctx.scale(1.55, 1.55);
    const face = faceTexture();
    ctx.drawImage(face.image, -256, -256, 512, 512);
    ctx.restore();

    // glowing eyes over sockets
    for (const [x, y, r] of [[W / 2 - 108, H / 2 - 76, 17], [W / 2 + 108, H / 2 - 76, 17]]) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4.2);
      g.addColorStop(0, 'rgba(255,235,170,1)');
      g.addColorStop(0.18, 'rgba(255,160,40,0.95)');
      g.addColorStop(0.45, 'rgba(170,20,10,0.55)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r * 4.2, 0, 7); ctx.fill();
      ctx.fillStyle = '#120402';
      ctx.beginPath(); ctx.ellipse(x, y, 6, r, 0, 0, 7); ctx.fill();
    }

    // extra blood smears
    ctx.strokeStyle = 'rgba(95,2,6,0.75)';
    for (let i = 0; i < 12; i++) {
      ctx.lineWidth = 4 + Math.random() * 16;
      ctx.beginPath();
      const x = 220 + Math.random() * 580;
      const y = 180 + Math.random() * 520;
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + 30, y + 40, x - 30, y + 100, x + 10, y + 160);
      ctx.stroke();
    }
    // vignette
    const vg = ctx.createRadialGradient(W / 2, H / 2, 250, W / 2, H / 2, 700);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.92)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

    // scanlines
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 2);

    const vig = document.createElement('canvas');
    vig.width = W; vig.height = H;
    vig.getContext('2d').drawImage(c, 0, 0);
    this.scareImage = c;
  }

  hideLoading() {
    this.loading.classList.add('done');
    // remove it entirely even if the opacity transition never paints
    setTimeout(() => this.loading.classList.add('hidden'), 1000);
  }
  hideStart() {
    this.startScreen.classList.add('hidden');
    this.hud.classList.remove('hidden');
  }
  showStart() {
    this.startScreen.classList.remove('hidden');
    this.hud.classList.add('hidden');
  }
  showPause() { this.pauseScreen.classList.remove('hidden'); }
  hidePause() { this.pauseScreen.classList.add('hidden'); }

  setKeys(n) {
    this.keySlots.forEach((s, i) => s.classList.toggle('got', i < n));
    this.objective.textContent = n >= 5 ? 'UNLOCK THE EXIT GATE' : 'FIND THE 5 RUSTY KEYS';
    this.objectiveSub.textContent = n >= 5 ? 'The gate is waiting at the south end.' : `${5 - n} key${5 - n === 1 ? '' : 's'} still missing.`;
  }

  setBars(stamina, battery, flashlightOn) {
    this.staminaFill.style.width = `${Math.max(0, Math.min(100, stamina))}%`;
    this.batteryFill.style.width = `${Math.max(0, Math.min(100, battery))}%`;
    this.batteryFill.classList.toggle('low', battery < 20);
    this.batteryText.textContent = `${Math.round(battery)}%`;
    this.flashState.classList.toggle('off', !flashlightOn);
    if (this.lastFlash !== flashlightOn) {
      this.lastFlash = flashlightOn;
      this.flashState.innerHTML = flashlightOn ? 'FLASHLIGHT ON <span>F</span>' : 'FLASHLIGHT OFF <span>F</span>';
    }
  }

  prompt(text) {
    if (!text) { this.promptEl.classList.add('hidden'); this.crosshair.classList.remove('active'); return; }
    this.promptText.textContent = text;
    this.promptEl.classList.remove('hidden');
    this.crosshair.classList.add('active');
  }

  message(text, duration = 2.6, cls = '') {
    clearTimeout(this.msgTimer);
    this.messageEl.textContent = text;
    this.messageEl.className = `show ${cls}`;
    this.msgTimer = setTimeout(() => { this.messageEl.className = cls; }, duration * 1000);
  }

  room(name) {
    if (this.roomLabel.textContent === name) return;
    this.roomLabel.textContent = name;
    this.roomLabel.style.opacity = '0';
    requestAnimationFrame(() => { this.roomLabel.style.transition = 'opacity 0.8s'; this.roomLabel.style.opacity = '1'; });
  }

  setHeart(proximity, aggro) {
    const v = Math.max(0, proximity - 0.1) * 0.75 + Math.max(0, aggro - 0.6) * 0.25;
    this.bloodVignette.style.opacity = String(Math.min(0.9, v));
    this.bloodVignette.classList.toggle('pulse', proximity > 0.55 || aggro > 1);
    const warn = proximity > 0.72 || aggro > 1.05;
    this.clownWarning.classList.toggle('show', warn);
  }

  flash(amount = 1, duration = 220) {
    this.flashEl.style.transition = 'none';
    this.flashEl.style.opacity = String(amount);
    requestAnimationFrame(() => {
      this.flashEl.style.transition = `opacity ${duration}ms ease-out`;
      this.flashEl.style.opacity = '0';
    });
  }

  gateFlash() {
    this.gateFlashEl.style.transition = 'none';
    this.gateFlashEl.style.opacity = '0.92';
    requestAnimationFrame(() => {
      this.gateFlashEl.style.transition = 'opacity 3.2s ease-in';
      this.gateFlashEl.style.opacity = '0';
    });
  }

  showScare(text = "DON'T SCREAM") {
    $('scare-text').textContent = text;
    this.scareScreen.classList.remove('hidden');
    this.scareScreen.classList.remove('shake');
    // restart lunge animation
    this.scareCanvas.style.animation = 'none';
    void this.scareCanvas.offsetWidth;
    this.scareCanvas.style.animation = '';
    setTimeout(() => this.scareScreen.classList.add('shake'), 420);
  }

  hideScare() {
    this.scareScreen.classList.add('hidden');
    this.scareScreen.classList.remove('shake');
  }

  showEnd(kind, stats = {}) {
    this.hud.classList.add('hidden');
    this.endScreen.classList.remove('hidden');
    this.endScreen.classList.toggle('end-win', kind === 'win');
    $('end-kicker').textContent = kind === 'win' ? 'THE GATE SWINGS OPEN' : 'THE LAUGHING HOUSE CLAIMS ANOTHER';
    $('end-title').textContent = kind === 'win' ? 'YOU ESCAPED' : 'YOU DIED';
    $('end-copy').textContent = kind === 'win'
      ? 'Cold air. Wet grass. Behind you, the calliope keeps playing — even though the power is out.'
      : 'The music stops. The lights go out. Nobody comes looking.';
    const statsEl = $('end-stats');
    statsEl.innerHTML = '';
    const items = [
      ['KEYS', `${stats.keys ?? 0}/5`],
      ['TIME', stats.time ?? '0:00'],
      ['BATTERIES', String(stats.batteries ?? 0)],
    ];
    if (kind === 'win') items.push(['SCARES', String(stats.scares ?? 0)]);
    for (const [label, value] of items) {
      const d = document.createElement('div');
      d.innerHTML = `<b>${value}</b>${label}`;
      statsEl.appendChild(d);
    }
    $('restart-button').textContent = kind === 'win' ? 'ENTER AGAIN' : 'TRY AGAIN';
  }

  hideEnd() { this.endScreen.classList.add('hidden'); }

  setGateOpen() {
    this.objective.textContent = 'THE GATE IS OPEN';
    this.objectiveSub.textContent = 'Go. Do not look back.';
  }
}
