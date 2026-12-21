import { HIFI, setHiFi, ensureHiFi } from './hifi.js';
// Big, simple touch controls. Plain DOM over the 3D canvas.
import * as THREE from 'three';
import { ENGINES, TRAIN_TYPES, engineById } from './roster.js';
import { THEMES } from './themes.js';
import { buildEngine } from './models.js';
import { cmsToKmh } from './trains.js';

const $ = (sel, el = document) => el.querySelector(sel);
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
};
const money = (p) => (p == null ? '' : '$' + p.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const hex = (c) => '#' + c.toString(16).padStart(6, '0');

// v1.10: full screen in any browser tab (the Start tap counts as the user's go-ahead);
// skipped when it already runs from the Home Screen icon
function goFullscreen() {
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const d = document.documentElement;
  if (standalone || document.fullscreenElement || document.webkitFullscreenElement) return;
  try {
    const req = d.requestFullscreen || d.webkitRequestFullscreen;
    const p = req && req.call(d, { navigationUI: 'hide' });
    if (p && p.then) p.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {});
  } catch (e) {}
}

export class UI {
  constructor(app) {
    this.app = app;
    this.thumbs = {};
    this.build();
    this.refresh();
  }

  build() {
    const app = this.app;
    // splash
    $('#start').addEventListener('click', async () => {
      goFullscreen();
      $('#splash').classList.add('gone');
      try {
        await app.audio.start();
        app.audio.setEnabled(app.audio.enabled);
      } catch (e) {}
      if (!app.helpSeen) setTimeout(() => this.showHelp(), 900);
    });
    $('#version').textContent = 'v1.10';
    if (app.resumed) {
      $('#start').innerHTML = '▶&nbsp; Carry on';
      document.querySelector('#splash .sub').textContent = 'Welcome back. Your trains are just where you left them.';
    }

    // top bar views
    const views = [
      ['layout', '🗺️', 'Whole layout'],
      ['follow', '🎥', 'Follow train'],
      ['trackside', '📷', 'Trackside'],
      ['cab', '🚂', "Driver's view"],
    ];
    const vb = $('#views');
    for (const [id, icon, label] of views) {
      vb.append(
        h('button', { class: 'view-btn', 'data-view': id, onclick: () => app.setView(id) }, h('span', { class: 'ico' }, icon), h('span', {}, label)),
      );
    }
    $('#btn-help').addEventListener('click', () => this.showHelp());
    // layout picker: four big cards
    const T = app.theme;
    $('#splash-layout').textContent = `Layout: ${T.state} · ${T.title}`;
    const cards = $('#layout-cards');
    for (const L of Object.values(THEMES)) {
      cards.append(
        h(
          'button',
          { class: 'layout-card' + (L.id === T.id ? ' here' : ''), onclick: () => (L.id === T.id ? this.hide('#layouts') : app.switchLayout(L.id)) },
          h('span', { class: 'lc-emoji' }, L.emoji),
          h('span', { class: 'lc-state' }, L.state),
          h('span', { class: 'lc-title' }, L.title),
          h('span', {}, L.blurb),
          h('span', { class: 'lc-here' }, '✓ You are here'),
        ),
      );
    }
    $('#btn-layouts').addEventListener('click', () => this.show('#layouts'));
    $('#layouts-close').addEventListener('click', () => this.hide('#layouts'));
    $('#splash-layouts').addEventListener('click', (ev) => {
      ev.stopPropagation();
      this.show('#layouts');
    });
    $('#btn-sound').addEventListener('click', () => {
      app.audio.setEnabled(!app.audio.enabled);
      if (app.audio.enabled) app.audio.start();
      app.save();
      this.refresh();
    });
    $('#btn-auto-all').addEventListener('click', () => {
      for (const t of app.railway.trains) t.auto = true;
      app.save();
      this.refresh();
      this.toast('All trains are now driving themselves');
    });

    // controller panel
    const lever = $('#lever');
    const knob = $('#lever-knob');
    const setFromEvent = (e) => {
      const r = lever.getBoundingClientRect();
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
      const v = Math.max(0, Math.min(1, 1 - (y - 22) / (r.height - 44)));
      const t = app.selected;
      if (!t) return;
      if (t.auto) {
        t.auto = false;
        t.dir = 1;
      }
      t.throttle = v < 0.04 ? 0 : v;
      this.refresh();
    };
    let dragging = false;
    lever.addEventListener('pointerdown', (e) => {
      dragging = true;
      lever.setPointerCapture(e.pointerId);
      setFromEvent(e);
    });
    lever.addEventListener('pointermove', (e) => dragging && setFromEvent(e));
    lever.addEventListener('pointerup', () => {
      dragging = false;
      app.save();
    });
    lever.addEventListener('pointercancel', () => (dragging = false));
    this.knob = knob;

    $('#btn-stop').addEventListener('click', () => {
      const t = app.selected;
      if (!t) return;
      t.auto = false;
      t.throttle = 0;
      app.save();
      this.refresh();
    });
    $('#btn-fwd').addEventListener('click', () => this.setDir(1));
    $('#btn-rev').addEventListener('click', () => this.setDir(-1));
    $('#btn-me').addEventListener('click', () => {
      const t = app.selected;
      if (!t) return;
      t.auto = false;
      t.throttle = Math.min(1, Math.abs(t.speed) / t.vmax);
      t.dir = t.speed < 0 ? -1 : 1;
      app.save();
      this.refresh();
    });
    $('#btn-auto').addEventListener('click', () => {
      const t = app.selected;
      if (!t) return;
      t.auto = true;
      t.state = 'run';
      t.travel = 200;
      app.save();
      this.refresh();
    });
    const whistle = $('#btn-whistle');
    const startW = (e) => {
      e.preventDefault();
      if (!app.selected) return;
      app.audio.start();
      app.audio.startHorn(app.selected);
      whistle.classList.add('down');
    };
    const stopW = () => {
      if (!app.selected) return;
      app.audio.stopHorn(app.selected);
      whistle.classList.remove('down');
    };
    whistle.addEventListener('pointerdown', startW);
    whistle.addEventListener('pointerup', stopW);
    whistle.addEventListener('pointerleave', stopW);
    whistle.addEventListener('pointercancel', stopW);
    whistle.addEventListener('contextmenu', (e) => e.preventDefault());
    $('#btn-info').addEventListener('click', () => app.selected && this.showEngine(app.selected.engine, false));
    $('#btn-remove').addEventListener('click', () => {
      const t = app.selected;
      if (!t) return;
      this.confirm(`Take ${t.engine.number} off the layout?`, 'Yes, take it off', () => {
        app.removeTrain(t);
        this.refresh();
      });
    });
    $('#panel-close').addEventListener('click', () => {
      $('#panel').classList.toggle('collapsed');
    });

    // shed overlay
    $('#shed-close').addEventListener('click', () => this.hide('#shed'));
    $('#detail-close').addEventListener('click', () => this.hide('#detail'));
    $('#help-close').addEventListener('click', () => {
      this.hide('#help');
      app.helpSeen = true;
      app.save();
    });
    $('#btn-reset').addEventListener('click', () =>
      this.confirm('Put the layout back to how it started?', 'Yes, start fresh', () => {
        app.resetLayout();
        this.hide('#help');
      }),
    );
    // engine models: Standard (code) or Blender (files); switching reloads, the save keeps the trains
    const info = $('#model-info');
    const on = HIFI.wanted && !HIFI.error;
    $('#btn-model-std').classList.toggle('on', !on);
    $('#btn-model-hifi').classList.toggle('on', !!on);
    info.textContent = on
      ? `Blender: ${HIFI.count} model${HIFI.count === 1 ? '' : 's'}, ${Math.round(HIFI.bytes / 1024)} KB, loaded in ${(HIFI.ms / 1000).toFixed(1)} s`
      : HIFI.error ? 'Blender models failed to load' : 'Standard: built in code, 0 KB to download';
    const pick = (hifi) => {
      if (hifi === !!on) return;
      setHiFi(hifi);
      app.save();
      location.reload();
    };
    $('#btn-model-std').addEventListener('click', () => pick(false));
    $('#btn-model-hifi').addEventListener('click', () => pick(true));
    // volume
    const vol = $('#volume');
    vol.value = String(Math.round(app.audio.volume * 100));
    vol.addEventListener('input', () => {
      app.audio.setVolume(Number(vol.value) / 100);
      app.save();
    });
  }

  setDir(d) {
    const t = this.app.selected;
    if (!t) return;
    if (t.auto) {
      t.auto = false;
      t.throttle = 0;
    }
    if (t.dir !== d && Math.abs(t.speed) > 0.5) {
      this.toast('Stopping first, then changing direction');
      t.pendingDir = d;
      t.throttleBefore = t.throttle;
      t.throttle = 0;
    } else t.dir = d;
    this.app.save();
    this.refresh();
  }

  show(sel) {
    $(sel).classList.add('open');
  }
  hide(sel) {
    $(sel).classList.remove('open');
  }

  toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => el.classList.remove('show'), 2600);
  }

  confirm(msg, yes, fn) {
    const box = $('#confirm');
    $('#confirm-msg').textContent = msg;
    const y = $('#confirm-yes');
    y.textContent = yes;
    y.onclick = () => {
      this.hide('#confirm');
      fn();
    };
    $('#confirm-no').onclick = () => this.hide('#confirm');
    this.show('#confirm');
  }

  flash(t) {
    this.toast(`${t.engine.number} selected`);
  }

  showHelp() {
    this.show('#help');
  }

  // ----- train strip -----
  refresh() {
    const app = this.app;
    const strip = $('#strip');
    strip.innerHTML = '';
    const full = app.railway.trains.length >= 9;
    strip.append(h('button', { class: 'train-card add', onclick: () => (full ? this.toast('The layout is full. Take a train off first.') : this.openShed()) }, h('span', { class: 'plus' }, '+'), h('span', { class: 'tc-text' }, h('b', {}, 'Add a train'), h('small', {}, 'Visit the engine shed'))));
    for (const t of app.railway.trains) {
      const e = t.engine;
      const card = h(
        'button',
        { class: 'train-card' + (app.selected === t ? ' sel' : ''), onclick: () => app.select(t) },
        h('span', { class: 'swatch', style: `background:${hex(e.colours.body)}` }, h('span', { class: 'swatch-stripe', style: `background:${hex(e.colours.stripe ?? e.colours.lining ?? e.colours.body)}` })),
        h('span', { class: 'tc-text' }, h('b', {}, e.number), h('small', {}, e.nickname || e.name), h('small', { class: 'status', 'data-id': t.id }, '')),
      );
      strip.append(card);
    }

    // view buttons
    for (const b of document.querySelectorAll('.view-btn')) b.classList.toggle('on', b.dataset.view === app.view);
    $('#btn-sound').textContent = app.audio.enabled ? '🔊' : '🔇';

    // panel
    const t = app.selected;
    $('#panel').classList.toggle('empty', !t);
    if (!t) return;
    const e = t.engine;
    $('#p-number').textContent = e.number;
    $('#p-name').textContent = e.name;
    $('#p-swatch').style.background = hex(e.colours.body);
    $('#btn-whistle').textContent = e.kind === 'steam' ? 'Whistle' : 'Horn';
    $('#btn-me').classList.toggle('on', !t.auto);
    $('#btn-auto').classList.toggle('on', t.auto);
    $('#btn-fwd').classList.toggle('on', !t.auto && t.dir > 0);
    $('#btn-rev').classList.toggle('on', !t.auto && t.dir < 0);
    $('#panel').classList.toggle('is-auto', t.auto);
  }

  tick(dt) {
    const app = this.app;
    const t = app.selected;
    // finish a direction change once stopped
    for (const tr of app.railway.trains) {
      if (tr.pendingDir && Math.abs(tr.speed) < 0.3) {
        tr.dir = tr.pendingDir;
        tr.throttle = tr.throttleBefore || 0.3;
        tr.pendingDir = 0;
        if (tr === t) this.refresh();
      }
    }
    this._t = (this._t || 0) + dt;
    if (this._t < 0.2) {
      if (t) this.updateKnob(t);
      return;
    }
    this._t = 0;
    for (const el of document.querySelectorAll('.status')) {
      const tr = app.railway.trains.find((x) => String(x.id) === el.dataset.id);
      if (!tr) continue;
      el.textContent = statusText(tr);
    }
    if (!t) return;
    $('#p-speed').textContent = Math.round(t.kmh);
    $('#p-status').textContent = statusText(t);
    this.updateKnob(t);
  }
  updateKnob(t) {
    const lever = $('#lever');
    const hgt = lever.clientHeight;
    const v = t.auto ? Math.abs(t.speed) / t.vmax : t.throttle;
    this.knob.style.transform = `translateY(${(1 - v) * (hgt - 44)}px)`;
    $('#lever-fill').style.height = `${v * 100}%`;
  }

  // ----- engine shed -----
  renderThumbs() {
    if (this.thumbsDone) return;
    this.thumbsDone = true;
    const W = 360, H = 200;
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(W, H);
    r.setPixelRatio(1);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    const sc = new THREE.Scene();
    sc.add(new THREE.HemisphereLight(0xffffff, 0x666655, 1.3));
    const d = new THREE.DirectionalLight(0xffffff, 2.2);
    d.position.set(30, 50, 60);
    sc.add(d);
    const cam = new THREE.PerspectiveCamera(30, W / H, 1, 1000);
    for (const e of ENGINES) {
      const parts = buildEngine(e);
      const g = new THREE.Group();
      let off = 0;
      for (const v of parts) {
        v.group.position.x = -off - v.length / 2;
        off += v.length + 0.25;
        g.add(v.group);
      }
      g.position.x = off / 2;
      // track piece
      const rail = new THREE.Mesh(new THREE.BoxGeometry(off + 10, 0.4, 4), new THREE.MeshStandardMaterial({ color: 0x6a6158 }));
      rail.position.y = -0.2;
      g.add(rail);
      sc.add(g);
      const span = Math.max(off, 18);
      cam.position.set(span * 0.5, span * 0.33, span * 1.3);
      cam.lookAt(0, 2.2, 0);
      r.render(sc, cam);
      this.thumbs[e.id] = r.domElement.toDataURL('image/png');
      sc.remove(g);
      g.traverse((o) => o.geometry && o.geometry.dispose());
    }
    r.dispose();
    r.forceContextLoss();
  }

  openShed() {
    this.renderThumbs();
    const grid = $('#shed-grid');
    grid.innerHTML = '';
    // this layout's own engines first, then the rest of Australia
    const here = this.app.theme.id;
    const local = (e) => (e.state || 'nsw') === here;
    const groups = [
      [`${this.app.theme.state} engines – this layout`, ENGINES.filter(local)],
      ['Steam engines from other states', ENGINES.filter((e) => !local(e) && e.kind === 'steam')],
      ['Diesel and electric from other states', ENGINES.filter((e) => !local(e) && e.kind !== 'steam')],
    ];
    for (const [title, list] of groups) {
      grid.append(h('h3', { class: 'shed-h' }, title));
      for (const e of list) {
        const onLayout = this.app.railway.trains.some((t) => t.engine.id === e.id);
        grid.append(
          h(
            'button',
            { class: 'engine-card' + (e.featured ? ' featured' : ''), onclick: () => this.showEngine(e, true) },
            h('img', { src: this.thumbs[e.id], alt: e.name }),
            h('div', { class: 'ec-num' }, e.number),
            h('div', { class: 'ec-name' }, e.name),
            h('div', { class: 'ec-meta' }, `${e.wheels} · ${e.built}`),
            h('div', { class: 'ec-tag' }, e.rarity),
            onLayout ? h('div', { class: 'ec-on' }, 'On the layout') : null,
          ),
        );
      }
    }
    this.show('#shed');
  }

  showEngine(e, canAdd) {
    this.renderThumbs();
    const app = this.app;
    const box = $('#detail-body');
    box.innerHTML = '';
    let chosenType = e.defaultTrain;
    const typeKeys = trainChoices(e);
    const typeBtns = typeKeys.map((k) =>
      h('button', { class: 'choice' + (k === chosenType ? ' on' : ''), onclick: (ev) => {
        chosenType = k;
        for (const b of typeBtns) b.classList.remove('on');
        ev.currentTarget.classList.add('on');
      } }, TRAIN_TYPES[k].label),
    );
    // which track: main line (default) or the inner loop, which takes one train
    let chosenLoop = 'main';
    const loopBusy = app.railway.trains.some((t) => t.loop === app.railway.loops.branch);
    const loopBtns = [['main', 'Main line'], ['branch', 'Inner loop']].map(([k, label]) =>
      h('button', { class: 'choice' + (k === 'main' ? ' on' : ''), ...(k === 'branch' && loopBusy ? { disabled: '' } : {}), onclick: (ev) => {
        chosenLoop = k;
        for (const b of loopBtns) b.classList.remove('on');
        ev.currentTarget.classList.add('on');
      } }, k === 'branch' && loopBusy ? 'Inner loop (in use)' : label),
    );
    const m = e.model;
    box.append(
      h('img', { class: 'detail-img', src: this.thumbs[e.id], alt: e.name }),
      h('div', { class: 'detail-head' }, h('span', { class: 'd-num' }, e.number), h('span', { class: 'd-name' }, e.name)),
      e.nickname ? h('div', { class: 'd-nick' }, '“' + e.nickname + '”') : null,
      h('p', { class: 'd-story' }, e.story),
      h(
        'table',
        { class: 'd-facts' },
        h('tr', {}, h('th', {}, 'Wheels'), h('td', {}, e.wheels)),
        h('tr', {}, h('th', {}, 'Built'), h('td', {}, `${e.built}, ${e.builder}`)),
        h('tr', {}, h('th', {}, 'Top speed'), h('td', {}, `${e.maxKmh} km/h`)),
        h('tr', {}, h('th', {}, 'Model'), h('td', {}, `${m.maker}${m.scale !== '-' ? ' (' + m.scale + ' scale)' : ''}`)),
        m.price ? h('tr', {}, h('th', {}, 'Price'), h('td', {}, `${money(m.price)} – ${m.note}`)) : h('tr', {}, h('th', {}, 'Note'), h('td', {}, m.note)),
      ),
      h('button', { class: 'big-btn ghost', onclick: () => { app.audio.start(); app.audio.preview(e); } }, e.kind === 'steam' ? '🔊 Hear the whistle' : '🔊 Hear the horn'),
    );
    if (canAdd) {
      box.append(
        h('div', { class: 'd-label' }, 'Which train should it pull?'),
        h('div', { class: 'choices' }, typeBtns),
        h('div', { class: 'd-label' }, 'Which track?'),
        h('div', { class: 'choices' }, loopBtns),
        h('button', { class: 'big-btn go', onclick: async () => {
          await ensureHiFi(e.id);
          const t = app.addTrain(e.id, chosenType, chosenLoop);
          if (!t) {
            this.toast('No room on the tracks. Take a train off first.');
            return;
          }
          this.hide('#detail');
          this.hide('#shed');
          app.setView('follow');
          this.toast(`${e.number} is on the ${t.loop.label.toLowerCase()}`);
        } }, '✅  Put it on the layout'),
      );
    }
    this.show('#detail');
  }
}

function trainChoices(e) {
  if (e.type === 'xpt') return ['xpt'];
  if (e.type === 'railmotor') return ['solo'];
  const base = ['express', 'mail', 'goods', 'coal', 'heritage', 'solo'];
  if (e.kind !== 'steam') base.splice(4, 0, 'container');
  const keys = [e.defaultTrain, ...base.filter((k) => k !== e.defaultTrain)];
  return keys.slice(0, 6);
}

function statusText(t) {
  const sp = Math.abs(t.speed);
  if (t.blocked) return 'Waiting – train ahead';
  if (t.auto && t.state === 'dwell') return 'At the station';
  if (sp < 0.3) return t.auto ? 'Waiting at signal' : 'Stopped';
  return `${Math.round(cmsToKmh(sp))} km/h${t.speed < 0 ? ' backwards' : ''}`;
}

export { engineById };
