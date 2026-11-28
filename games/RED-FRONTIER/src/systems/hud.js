import { formatMoney, clamp } from '../core/util.js';
import { WEAPONS } from '../entities/player.js';

const RING = 2 * Math.PI * 18;
const DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = {
      hud: $('hud'), menu: $('menu'), pause: $('pause'), death: $('death'), ending: $('ending'),
      loading: $('loading'), questTitle: $('quest-title'), questObj: $('quest-obj'),
      compass: $('compass-strip'), compassDist: $('compass-dist'),
      money: $('money-val'), weapon: $('weapon-name'), mag: $('ammo-mag'), res: $('ammo-res'),
      pips: $('ammo-pips'), crosshair: $('crosshair'), hint: $('hint'), hintText: $('hint-text'),
      toasts: $('toast-stack'), subtitle: $('subtitle'), subSpeaker: $('sub-speaker'), subLine: $('sub-line'),
      subNext: document.querySelector('.sub-next'), chapter: $('chapter-card'),
      chapterKicker: $('chapter-kicker'), chapterTitle: $('chapter-title'),
      deadEye: $('dead-eye-overlay'), damage: $('damage-flash'), fps: $('fps'),
      deathSub: $('death-sub'), endingText: $('ending-text'), endingStats: $('ending-stats'),
      lbTop: $('letterbox-top'), lbBottom: $('letterbox-bottom'),
      cores: {
        health: $('core-health'), stamina: $('core-stamina'), deadeye: $('core-deadeye'),
      },
    };
    this.rings = {};
    for (const k of ['health', 'stamina', 'deadeye']) {
      const c = this.el.cores[k]?.querySelector('.fill');
      if (c) { c.style.strokeDasharray = `${RING}`; this.rings[k] = c; }
    }
    this.buildCompass();
    this.subQueue = [];
    this.subT = 0;
    this.chapterT = 0;
    this.toastKeys = new Map();
    this.hintKey = '';
    this.fpsAcc = 0; this.fpsN = 0; this.fpsT = 0;
    this.deadEyeT = 0;
    this.damageT = 0;
    this.target = null;
    this.questTitleText = '';
    this.questObjText = '';
  }

  renderInventory(game) {
    const inv = game.inventory;
    const p = game.player;
    const grid = $('inv-grid');
    const money = $('inv-money');
    if (!grid || !inv) return;
    money.textContent = `$${formatMoney(p.money)}`;
    $('inv-cap').textContent = `${inv.usedSlots} / ${inv.capacity} SLOTS`;
    const rows = inv.list();
    if (!rows.length) {
      grid.innerHTML = '<div class="inv-empty">Your satchel is empty. Loot the fallen.</div>';
    } else {
      grid.innerHTML = rows.map(({ id, count, def }) => {
        const sellable = def.price > 0;
        return `<div class="inv-item">
          <div class="inv-top">
            <span class="inv-glyph">${def.glyph}</span>
            <span class="inv-name">${def.name}<span class="inv-kind">${def.kind}</span></span>
            <span class="inv-count">×${count}</span>
          </div>
          <div class="inv-desc">${def.desc}</div>
          <div class="inv-actions">
            <button class="mini-btn" data-use="${id}" ${def.use ? '' : 'disabled'}>USE</button>
            <button class="mini-btn sell" data-sell="${id}" ${sellable ? '' : 'disabled'}>SELL $${def.price.toFixed(2)}</button>
          </div>
        </div>`;
      }).join('');
    }
    const ammo = Object.keys(p.ammo).map((k) => {
      const a = p.ammo[k];
      const owned = p.owned.has(k) ? '' : ' (not owned)';
      return `<span>${WEAPONS[k].name.toUpperCase()}${owned} <b>${a.mag} / ${a.reserve}</b></span>`;
    }).join('');
    $('inv-ammo').innerHTML = ammo;
  }

  renderGang(game) {
    const g = game.playerGang;
    const body = $('gang-body');
    if (!g || !body) return;
    const color = `#${g.color.toString(16).padStart(6, '0')}`;
    $('gang-cash').textContent = `$${formatMoney(game.player.money)}`;
    if (!g.founded) {
      $('gang-kicker').textContent = 'THE OLD WEST';
      $('gang-title').textContent = 'FOUND A GANG';
      $('gang-foot').textContent = `FOUNDING COST $${g.foundCost.toFixed(2)}`;
      body.innerHTML = `<div class="gang-found">
        <div class="gang-copy">
          <p>Ride with men who answer to your name. Found a gang, pick your colours, then recruit riders to stand beside you in a fight.</p>
          <p><b>Found a gang</b> costs <span class="price">$${g.foundCost.toFixed(2)}</span>. Recruits cost <span class="price">$${g.recruitCost.toFixed(2)}</span> a head and follow you, shooting at anyone who draws on you.</p>
          <p class="gang-note">You can keep up to ${g.maxMembers} riders. Recruits answer wherever you are.</p>
        </div>
        <div class="gang-form">
          <label for="gang-name-input">GANG NAME</label>
          <input id="gang-name-input" maxlength="18" value="THE DUST RIDERS" spellcheck="false" />
          <label>COLOURS</label>
          <div class="swatches">${g.swatches.map((c, i) => `<button class="swatch${i === g.swatch ? ' sel' : ''}" data-color="${i}" style="background:#${c.toString(16).padStart(6, '0')}"></button>`).join('')}</div>
          <button class="btn primary" id="btn-found-gang">FOUND THE GANG</button>
        </div>
      </div>`;
      return;
    }
    $('gang-kicker').textContent = `${g.members.length} / ${g.maxMembers} RIDERS`;
    $('gang-title').textContent = g.name;
    $('gang-title').style.color = color;
    $('gang-foot').textContent = `RECRUIT $${g.recruitCost.toFixed(2)} · MEMBERS ${g.members.length}/${g.maxMembers}`;
    const roster = g.members.length
      ? g.members.map((m) => `<div class="roster-row" style="--row-color:${color}">
          <span class="roster-name">${m.displayName}</span>
          <span class="roster-hp"><i style="width:${Math.max(0, Math.round((m.health / m.maxHealth) * 100))}%"></i></span>
          <span class="roster-status">${m.dead ? 'DOWN' : 'READY'}</span>
        </div>`).join('')
      : '<div class="inv-empty">No riders yet. Recruit a hand.</div>';
    const rivals = game.gangs ? game.gangs.list().map((r) => `<div class="rival">
        <span class="dot" style="background:#${r.color.toString(16).padStart(6, '0')}"></span>
        <span style="width:118px">${r.short}</span>
        <span class="bar"><i style="width:${Math.min(100, game.gangs.heatOf(r.id) * 12.5)}%"></i></span>
        <span class="tag">${game.gangs.heatOf(r.id) >= 4 ? 'HUNTING YOU' : `HEAT ${Math.round(game.gangs.heatOf(r.id))}`}</span>
      </div>`).join('') : '';
    body.innerHTML = `<div class="gang-roster">${roster}</div>
      <div class="gang-actions">
        <button class="btn primary" id="btn-recruit">RECRUIT A RIDER · $${g.recruitCost.toFixed(2)}</button>
        <button class="btn" id="btn-dismiss-gang">DISBAND THE GANG</button>
      </div>
      <div class="gang-rivals"><div class="sheet-kicker" style="margin:6px 0 2px">RIVAL GANGS</div>${rivals}</div>`;
  }

  setTerritory(gang, heat) {
    const wrap = $('territory');
    if (!wrap) return;
    if (!gang) { wrap.classList.add('hidden'); this.terrId = null; this.terrHeat = ''; return; }
    if (this.terrId !== gang.id) {
      this.terrId = gang.id;
      $('terr-name').textContent = `${gang.short} TERRITORY`;
      wrap.querySelector('.terr-dot').style.color = `#${gang.color.toString(16).padStart(6, '0')}`;
    }
    const label = heat >= 4 ? '· HUNTING YOU' : heat > 0.5 ? `· HEAT ${Math.round(heat)}` : '';
    if (this.terrHeat !== label) {
      this.terrHeat = label;
      $('terr-heat').textContent = label;
    }
    wrap.classList.remove('hidden');
  }

  buildCompass() {
    if (!this.el.compass) return;
    let html = '';
    for (let copy = 0; copy < 3; copy++) {
      for (let d = 0; d < 360; d += 15) {
        const x = (copy * 360 + d) * 2;
        if (d % 45 === 0) {
          const card = d % 90 === 0 ? ' card' : '';
          html += `<span class="cmp-lbl${card}" style="left:${x}px">${DIRS[(d / 45) % 8]}</span>`;
        } else {
          html += `<span class="cmp-tick" style="left:${x}px"></span>`;
        }
      }
    }
    this.el.compass.innerHTML = html;
    this.el.compass.style.width = `${3 * 360 * 2}px`;
  }

  showScreen(name) {
    for (const k of ['menu', 'pause', 'death', 'ending', 'loading']) {
      if (this.el[k]) this.el[k].classList.toggle('hidden', k !== name);
    }
    if (this.el.hud) this.el.hud.classList.toggle('hidden', !!name);
  }

  hideLoading() {
    if (this.el.loading) this.el.loading.classList.add('hidden');
  }

  setQuest(title, obj, target = null) {
    this.questTitleText = title || '';
    this.questObjText = obj || '';
    if (this.el.questTitle) {
      if (this.el.questTitle.textContent !== title) {
        this.el.questTitle.textContent = title;
        this.el.questTitle.classList.remove('pop');
        void this.el.questTitle.offsetWidth;
        this.el.questTitle.classList.add('pop');
      }
    }
    if (this.el.questObj) this.el.questObj.textContent = obj || '';
    this.target = target;
  }

  message(text, key = text, kind = '') {
    const now = performance.now();
    const last = this.toastKeys.get(key) || 0;
    if (now - last < 2000) return;
    this.toastKeys.set(key, now);
    if (!this.el.toasts) return;
    const div = document.createElement('div');
    div.className = `toast ${kind}`;
    div.textContent = text;
    this.el.toasts.appendChild(div);
    setTimeout(() => { div.classList.add('out'); }, 2600);
    setTimeout(() => { div.remove(); }, 3300);
    while (this.el.toasts.children.length > 5) this.el.toasts.firstChild.remove();
  }

  say(speaker, line, seconds = 0) {
    this.subQueue.push({ speaker, line, seconds });
    if (this.subQueue.length === 1) this.nextSub();
  }

  clearSubtitles() {
    this.subQueue.length = 0;
    if (this.el.subtitle) this.el.subtitle.classList.add('hidden');
  }

  nextSub() {
    const item = this.subQueue[0];
    if (!item) {
      if (this.el.subtitle) this.el.subtitle.classList.add('hidden');
      return;
    }
    if (this.el.subtitle) this.el.subtitle.classList.remove('hidden');
    if (this.el.subSpeaker) this.el.subSpeaker.textContent = item.speaker;
    if (this.el.subLine) this.el.subLine.textContent = item.line;
    if (this.el.subNext) this.el.subNext.style.visibility = item.seconds ? 'hidden' : 'visible';
    this.subT = item.seconds || 0;
  }

  advanceSubtitle() {
    if (!this.subQueue.length) return false;
    if (this.subT > 0) return false;
    this.subQueue.shift();
    this.nextSub();
    return true;
  }

  get subtitleActive() { return this.subQueue.length > 0; }

  chapter(kicker, title, seconds = 4.5) {
    if (!this.el.chapter) return;
    this.el.chapterKicker.textContent = kicker;
    this.el.chapterTitle.textContent = title;
    this.el.chapter.classList.remove('hidden');
    this.el.chapter.classList.remove('show');
    void this.el.chapter.offsetWidth;
    this.el.chapter.classList.add('show');
    this.chapterT = seconds;
  }

  letterbox(on) {
    this.el.lbTop?.classList.toggle('down', on);
    this.el.lbBottom?.classList.toggle('down', on);
  }

  flashDamage() { this.damageT = 0.55; }

  showDeath(sub) {
    if (this.el.deathSub) this.el.deathSub.textContent = sub || 'The frontier takes another.';
    this.showScreen('death');
  }

  showEnding(text, stats) {
    if (this.el.endingText) this.el.endingText.textContent = text;
    if (this.el.endingStats) this.el.endingStats.innerHTML = stats || '';
    this.showScreen('ending');
  }

  hint(text) {
    if (!text) {
      if (this.hintKey) { this.el.hint?.classList.add('hidden'); this.hintKey = ''; }
      return;
    }
    if (this.hintKey !== text) {
      this.hintKey = text;
      if (this.el.hintText) this.el.hintText.textContent = text;
      this.el.hint?.classList.remove('hidden');
    }
  }

  update(dt, game) {
    const p = game.player;
    if (!p) return;

    // cores
    if (this.rings.health) this.rings.health.style.strokeDashoffset = `${RING * (1 - p.health / p.maxHealth)}`;
    if (this.rings.stamina) this.rings.stamina.style.strokeDashoffset = `${RING * (1 - p.stamina / 100)}`;
    if (this.rings.deadeye) this.rings.deadeye.style.strokeDashoffset = `${RING * (1 - p.deadEye / 100)}`;
    this.el.cores.deadeye?.classList.toggle('active', p.deadEyeOn);

    if (this.el.money) this.el.money.textContent = formatMoney(p.money);

    const def = p.weaponDef;
    const a = p.ammo[p.weapon];
    if (this.el.weapon) this.el.weapon.textContent = def.name;
    if (this.el.mag) this.el.mag.textContent = String(a.mag);
    if (this.el.res) this.el.res.textContent = String(a.reserve);
    if (this.el.mag) this.el.mag.classList.toggle('low', a.mag <= Math.ceil(def.mag * 0.34));
    if (this.el.pips) {
      if (this.el.pips.childElementCount !== def.mag) {
        this.el.pips.innerHTML = '';
        for (let i = 0; i < def.mag; i++) {
          const d = document.createElement('i');
          this.el.pips.appendChild(d);
        }
      }
      const kids = this.el.pips.children;
      for (let i = 0; i < kids.length; i++) kids[i].classList.toggle('spent', i >= a.mag);
    }

    // crosshair
    const aim = p.aiming;
    this.el.crosshair?.classList.toggle('aim', aim);
    this.el.crosshair?.classList.toggle('hit', p.hitMarker > 0);
    this.el.crosshair?.classList.toggle('reload', p.reloadT > 0);

    if (this.el.deadEye) this.el.deadEye.classList.toggle('on', p.deadEyeOn);
    this.deadEyeT = p.deadEyeOn ? this.deadEyeT + dt : 0;

    if (this.damageT > 0) {
      this.damageT -= dt;
      if (this.el.damage) this.el.damage.style.opacity = String(clamp(this.damageT * 1.6, 0, 0.85));
    } else if (this.el.damage) {
      this.el.damage.style.opacity = '0';
    }

    if (this.chapterT > 0) {
      this.chapterT -= dt;
      if (this.chapterT <= 0) this.el.chapter?.classList.add('hidden');
    }

    // subtitles
    if (this.subQueue.length) {
      if (this.subT > 0) {
        this.subT -= dt;
        if (this.subT <= 0) {
          this.subQueue.shift();
          this.nextSub();
        }
      }
    }

    // compass
    const bearing = ((-p.camYaw * 180) / Math.PI % 360 + 360) % 360;
    if (this.el.compass) {
      const center = 120;
      const px = (bearing * 2) + 360 * 2;
      this.el.compass.style.transform = `translateX(${center - px}px)`;
    }
    if (this.el.compassDist) {
      if (this.target) {
        const dx = this.target.x - p.pos.x, dz = this.target.z - p.pos.z;
        const d = Math.hypot(dx, dz);
        this.el.compassDist.textContent = d > 6 ? `${Math.round(d)} yd` : 'HERE';
      } else {
        this.el.compassDist.textContent = '';
      }
    }

    // fps
    this.fpsAcc += dt; this.fpsN++;
    if (this.fpsAcc > 0.5) {
      if (this.el.fps) this.el.fps.textContent = `${Math.round(this.fpsN / this.fpsAcc)} FPS`;
      this.fpsAcc = 0; this.fpsN = 0;
    }
  }
}
