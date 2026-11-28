import {
  PALETTE, HELMETS, GOGGLES, GOGGLE_TINTS, JERSEYS, PANTS, HAIR, FACIAL, TATTOOS, TATTOO_COVERAGE,
} from './store.js';

const CLASS_SHORT = {
  '2-Stroke Dirt Bike': '2-STROKE',
  '4-Stroke Dirt Bike': '4-STROKE',
  'Electric / Sur-Ron style': 'ELECTRIC',
  '4-Wheel ATV': 'QUAD',
  '3-Wheel ATC Trike': 'TRIKE',
};

const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

const CHOICE = (key, label, opts, gear, scope) => `
  <div class="row" data-key="${key}" data-type="choice"${scope ? ` data-scope="${scope}"` : ''}>
    <label>${label}</label>
    <div class="chips">${opts.map(([v, t]) => `<button class="chip${String(gear[key]) === v ? ' on' : ''}" data-val="${v}">${t}</button>`).join('')}</div>
  </div>`;

const COLOR = (key, label, colors, gear, scope) => `
  <div class="row" data-key="${key}" data-type="color"${scope ? ` data-scope="${scope}"` : ''}>
    <label>${label}</label>
    <div class="swatches">${colors.map((c) => `<button class="sw${String(gear[key]).toLowerCase() === c.toLowerCase() ? ' on' : ''}" data-val="${c}" style="background:${c}"></button>`).join('')}</div>
  </div>`;

const TOGGLE = (key, label, gear, scope) => `
  <div class="row" data-key="${key}" data-type="toggle"${scope ? ` data-scope="${scope}"` : ''}>
    <label>${label}</label>
    <div class="chips"><button class="chip${gear[key] ? ' on' : ''}" data-val="on">Worn</button><button class="chip${!gear[key] ? ' on' : ''}" data-val="off">Off</button></div>
  </div>`;

export class CustomizeUI {
  constructor(opts) {
    this.root = opts.root;
    this.vehicles = opts.vehicles;
    this.vehicleIds = opts.vehicleIds;
    this.profile = opts.profile;
    this.selected = opts.selected;
    this.onGear = opts.onGear || (() => {});
    this.onBike = opts.onBike || (() => {});
    this.onSelect = opts.onSelect || (() => {});
    this.onClose = opts.onClose || (() => {});
    this.query = '';
    this.filter = 'all';
    this.limit = 48;
    this.matched = [];
    this.tab = 'rider';
    this.visible = false;
    this._build();
  }

  _build() {
    const r = this.root;
    r.innerHTML = '';
    r.className = 'cust hidden';

    const head = el('div', 'cust-head');
    head.appendChild(el('h2', null, 'GARAGE &amp; RIDER SETUP'));
    const close = el('button', 'btn ghost', 'RESUME ▸');
    close.onclick = () => this.onClose();
    head.appendChild(close);
    r.appendChild(head);

    r.appendChild(this._buildGarage());

    const tabs = el('div', 'tabs');
    for (const [id, label] of [['rider', 'Gear'], ['body', 'Body & Tattoos'], ['bike', 'Bike Styling']]) {
      const b = el('button', 'tab', label);
      b.dataset.tab = id;
      b.onclick = () => { this.tab = id; this.render(); };
      tabs.appendChild(b);
    }
    this.tabsEl = tabs;
    r.appendChild(tabs);

    this.body = el('div', 'cust-body');
    r.appendChild(this.body);

    this.body.addEventListener('click', (e) => this._onClick(e));
    this.body.addEventListener('input', (e) => this._onInput(e));
    this.garage.addEventListener('click', (e) => {
      const card = e.target.closest('.vcard');
      if (!card) return;
      this.selected = card.dataset.id;
      this.onSelect(this.selected);
      this.render();
    });
  }

  /* 500 machines need a search box and a class filter, not one long row. */
  _buildGarage() {
    const box = el('div', 'garage-box');
    const bar = el('div', 'garage-bar');
    this.search = el('input', 'garage-search');
    this.search.type = 'search';
    this.search.placeholder = 'Search bikes — brand, model or class';
    this.search.setAttribute('aria-label', 'Search bikes');
    this.search.oninput = () => {
      this.query = this.search.value.trim().toLowerCase();
      this.limit = 48;
      this.renderGarage();
    };
    bar.appendChild(this.search);

    this.filters = el('div', 'garage-filters');
    const seen = new Set();
    const classes = [['all', 'ALL']];
    for (const id of this.vehicleIds) {
      const v = this.vehicles[id];
      if (!v || seen.has(v.klass)) continue;
      seen.add(v.klass);
      classes.push([v.klass, CLASS_SHORT[v.klass] || v.klass]);
    }
    for (const [val, label] of classes) {
      const b = el('button', `chip${val === 'all' ? ' on' : ''}`, label);
      b.dataset.filter = val;
      b.onclick = () => {
        this.filter = val;
        this.limit = 48;
        for (const c of this.filters.children) c.classList.toggle('on', c.dataset.filter === val);
        this.renderGarage();
      };
      this.filters.appendChild(b);
    }
    bar.appendChild(this.filters);
    this.count = el('div', 'garage-count');
    bar.appendChild(this.count);
    box.appendChild(bar);

    this.garage = el('div', 'garage-row');
    box.appendChild(this.garage);
    return box;
  }

  renderGarage() {
    const q = this.query;
    const f = this.filter;
    const ids = this.vehicleIds.filter((id) => {
      const v = this.vehicles[id];
      if (!v) return false;
      if (f !== 'all' && v.klass !== f) return false;
      if (!q) return true;
      return `${v.name} ${v.className || ''} ${v.klass || ''} ${v.drivetrain || ''}`.toLowerCase().includes(q);
    });
    this.matched = ids;
    this.count.textContent = `${ids.length} of ${this.vehicleIds.length} bikes`;
    this.garage.innerHTML = '';
    const page = ids.slice(0, this.limit);
    for (const id of page) {
      const v = this.vehicles[id];
      const style = this.profile.bikes[id] || {};
      const card = el('div', `vcard${id === this.selected ? ' on' : ''}`);
      card.dataset.id = id;
      const stats = [
        ['SPEED', Math.min(1, v.engine.topSpeed / 34)],
        ['BALANCE', Math.min(1, v.wheelieTorque * 0.8 + 0.15)],
      ];
      card.innerHTML = `
        <div class="vswatch" style="background:${style.plastic || '#e8481f'}"></div>
        <div class="vname">${v.name}</div>
        <div class="vclass">${CLASS_SHORT[v.klass] || v.klass || ''}</div>
        <div class="vstats">${stats.map(([n, s]) => `<div class="stat"><span>${n}</span><i><b style="width:${Math.round(s * 100)}%"></b></i></div>`).join('')}</div>
        <div class="vdrive">${v.drivetrain}</div>`;
      this.garage.appendChild(card);
    }
    const left = ids.length - page.length;
    if (left > 0) {
      const more = el('button', 'btn ghost vmore', `SHOW ${Math.min(48, left)} MORE`);
      more.onclick = () => { this.limit += 48; this.renderGarage(); };
      this.garage.appendChild(more);
    }
    if (!ids.length) this.garage.appendChild(el('div', 'vempty', 'No bike matches that search.'));
  }

  _onClick(e) {
    const btn = e.target.closest('.chip, .sw');
    if (!btn) return;
    const row = btn.closest('.row');
    if (!row) return;
    const key = row.dataset.key;
    const type = row.dataset.type;
    let val = btn.dataset.val;
    if (type === 'toggle') val = val === 'on';
    else if (type === 'choice' && (key === 'gloves' || key === 'boots')) val = val === 'on';
    if (row.dataset.scope === 'bike') {
      const bike = this.profile.bikes[this.selected];
      bike[key] = val;
      this.onBike(this.selected, { ...bike });
    } else {
      this.profile.gear[key] = val;
      this.onGear({ ...this.profile.gear });
    }
    this.render();
  }

  _onInput(e) {
    if (e.target.type === 'range') {
      const key = e.target.dataset.key;
      const bike = this.profile.bikes[this.selected];
      bike[key] = Number(e.target.value);
      this.onBike(this.selected, { ...bike });
      const out = e.target.parentElement.querySelector('output');
      if (out) out.textContent = e.target.value;
    }
  }

  render() {
    this.renderGarage();

    for (const t of this.tabsEl.children) t.classList.toggle('on', t.dataset.tab === this.tab);

    const g = this.profile.gear;
    const bike = this.profile.bikes[this.selected];
    let html = '';
    if (this.tab === 'rider') {
      html += CHOICE('helmet', 'Helmet', HELMETS, g);
      html += COLOR('helmetColor', 'Helmet Paint', PALETTE.helmet, g);
      html += CHOICE('goggles', 'Goggles', GOGGLES, g);
      html += COLOR('goggleTint', 'Goggle Tint', GOGGLE_TINTS, g);
      html += CHOICE('jersey', 'Top', JERSEYS, g);
      html += COLOR('jerseyColor', 'Top Color', PALETTE.jersey, g);
      html += CHOICE('pants', 'Pants', PANTS, g);
      html += COLOR('pantsColor', 'Pants Color', PALETTE.pants, g);
      html += COLOR('gloveColor', 'Gloves', PALETTE.gloves, g);
      html += COLOR('bootColor', 'Boots', PALETTE.boots, g);
    } else if (this.tab === 'body') {
      html += COLOR('skin', 'Skin Tone', PALETTE.skin, g);
      html += CHOICE('hair', 'Hair', HAIR, g);
      html += CHOICE('facial', 'Facial Hair', FACIAL, g);
      html += CHOICE('tattoo', 'Tattoo Style', TATTOOS, g);
      html += CHOICE('tattooCoverage', 'Coverage', TATTOO_COVERAGE, g);
      html += `<p class="hint">Tattoos show on the arms and neck whenever you ride in a short-sleeve jersey or tank top.</p>`;
    } else {
      html += COLOR('plastic', 'Plastics', PALETTE.plastics, bike, 'bike');
      html += COLOR('accent', 'Graphics', PALETTE.plastics, bike, 'bike');
      html += COLOR('rim', 'Rims', PALETTE.rims, bike, 'bike');
      html += COLOR('exhaust', 'Exhaust / Trim', PALETTE.exhaust, bike, 'bike');
      html += COLOR('seat', 'Seat', PALETTE.seat, bike, 'bike');
      html += `<div class="row"><label>Race Number</label><div class="numrow"><input type="range" min="1" max="99" value="${bike.number}" data-key="number"><output>${bike.number}</output></div></div>`;
    }
    this.body.innerHTML = html;
  }

  open(profile, selected) {
    if (profile) this.profile = profile;
    if (selected) this.selected = selected;
    this.visible = true;
    this.root.classList.remove('hidden');
    this.render();
  }

  close() {
    this.visible = false;
    this.root.classList.add('hidden');
  }
}
