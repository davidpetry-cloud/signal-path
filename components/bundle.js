/* @ds-bundle: {"format":4,"namespace":"SignalPath","components":[{"name":"Button"},{"name":"ToggleButton"},{"name":"Meter"},{"name":"Fader"},{"name":"Knob"},{"name":"ChannelStrip"}]} */
(function () {
  'use strict';
  var React = window.React, h = React.createElement;
  var MINUS = '−', INF = '∞';

  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function snap(n, step, min) { return Number((Math.round((n - min) / step) * step + min).toFixed(6)); }
  function fmt(v, dec, signed) {
    var s = Math.abs(v).toFixed(dec);
    if (Number(s) === 0) return s;
    return (v < 0 ? MINUS : (signed ? '+' : '')) + s;
  }
  function parseNum(str) { return parseFloat(String(str).replace(/−/g, '-').replace(/[^0-9.+\-]/g, '')); }
  function omit(o, keys) {
    var r = {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k];
    return r;
  }
  function prefersReduced() {
    return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function useControllable(value, defaultValue, onChange) {
    var s = React.useState(defaultValue), inner = s[0], setInner = s[1];
    var controlled = value !== undefined;
    var set = React.useCallback(function (v) {
      if (!controlled) setInner(v);
      if (onChange) onChange(v);
    }, [controlled, onChange]);
    return [controlled ? value : inner, set];
  }
  // Shared keyboard rule for Fader and Knob: arrows = fine, Shift+arrows and PageUp/PageDown = coarse, Home/End = ends.
  function keyValue(e, v, min, max, fine, coarse) {
    var big = e.shiftKey ? coarse : fine;
    switch (e.key) {
      case 'ArrowUp': case 'ArrowRight': return v + big;
      case 'ArrowDown': case 'ArrowLeft': return v - big;
      case 'PageUp': return v + coarse;
      case 'PageDown': return v - coarse;
      case 'Home': return min;
      case 'End': return max;
    }
    return null;
  }

  /* A value you can always type: shows the number, commits on Enter or blur, Escape cancels. */
  function NumberReadout(p) {
    var s = React.useState(null), draft = s[0], setDraft = s[1];
    var shown = draft !== null ? draft : p.format(p.value);
    function commit() {
      if (draft === null) return;
      var n = p.parse ? p.parse(draft) : parseNum(draft);
      if (!isNaN(n)) p.onCommit(n);
      setDraft(null);
    }
    return h('span', { className: 'sp-readout-wrap' },
      h('input', {
        className: 'sp-readout', type: 'text', inputMode: 'decimal', value: shown,
        'aria-label': p.label,
        onChange: function (e) { setDraft(e.target.value); },
        onFocus: function (e) { e.target.select(); },
        onBlur: commit,
        onKeyDown: function (e) {
          if (e.key === 'Enter') { commit(); }
          else if (e.key === 'Escape') { setDraft(null); }
        }
      }),
      p.unit ? h('span', { className: 'sp-unit' }, p.unit) : null);
  }

  /* ---------- Button ---------- */
  function Button(p) {
    var rest = omit(p, ['variant', 'className', 'children']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('sp-btn', 'sp-btn-' + (p.variant || 'quiet'), p.className)
    }), p.children);
  }

  /* ---------- ToggleButton (arm / solo / mute / live) ---------- */
  function ToggleButton(p) {
    var st = useControllable(p.pressed, p.defaultPressed || false, p.onPressedChange);
    var on = st[0], kind = p.kind || 'mute';
    return h('button', {
      type: 'button', 'aria-pressed': on, 'aria-label': p['aria-label'], disabled: p.disabled,
      className: cx('sp-tgl', 'sp-tgl-' + kind, on && 'is-on', p.className),
      onClick: function () { st[1](!on); }
    }, h('span', { className: 'sp-tgl-led', 'aria-hidden': 'true' }), h('span', { className: 'sp-tgl-text' }, p.children));
  }

  /* ---------- Meter ---------- */
  var SEG = 20, FLOOR = -60, STEP = 3;
  var METER_TICKS = [0, -12, -24, -36, -48, -60];
  function Meter(p) {
    var level = p.level == null ? FLOOR : p.level;
    var label = p.label || 'Level';
    var reduced = prefersReduced();
    var ps = React.useState(FLOOR), peak = ps[0], setPeak = ps[1];
    var cs = React.useState(false), clip = cs[0], setClip = cs[1];
    React.useEffect(function () {
      setPeak(function (pk) { return level >= pk ? level : (reduced ? pk : Math.max(level, pk - 0.25)); });
      if (level >= 0) setClip(true);
    }, [level]);
    function reset() { setClip(false); setPeak(FLOOR); }
    var segs = [];
    for (var i = 0; i < SEG; i++) {
      var lo = FLOOR + i * STEP;
      var zone = lo >= -3 ? 'z-clip' : lo >= -12 ? 'z-sig' : 'z-cue';
      segs.push(h('span', { key: i, className: cx('sp-seg', zone, level > lo && 'on') }));
    }
    var txt = level <= FLOOR ? 'silent' : fmt(level, 1, true) + ' dBFS';
    return h('div', { className: cx('sp-meter', p.className) },
      h('div', { className: 'sp-meter-body' },
        p.showScale === false ? null : h('div', { className: 'sp-meter-scale', 'aria-hidden': 'true' },
          METER_TICKS.map(function (t) {
            return h('span', { key: t, className: 'sp-meter-tick', style: { bottom: ((t - FLOOR) / -FLOOR * 100) + '%' } }, t <= FLOOR ? MINUS + INF : fmt(t, 0, false));
          })),
        h('div', {
          className: 'sp-meter-bar', role: 'meter', 'aria-label': label,
          'aria-valuemin': FLOOR, 'aria-valuemax': 0, 'aria-valuenow': clamp(level, FLOOR, 0), 'aria-valuetext': txt
        }, segs)),
      h('span', { className: 'sp-meter-peak' },
        h('span', { className: 'sp-meter-peak-val' }, peak <= FLOOR ? MINUS + INF : fmt(peak, 1, true)),
        h('span', { className: 'sp-unit' }, 'dBFS')),
      h('button', {
        type: 'button', className: cx('sp-clip', clip && 'is-clip'),
        'aria-label': clip ? label + ' clipped. Reset clip indicator' : label + ' clip indicator, not clipped',
        onClick: reset
      }, 'CLIP'),
      h('span', { className: 'sp-sr', role: 'status' }, clip ? label + ' is clipping' : ''));
  }

  /* ---------- Fader ---------- */
  var FH = 216, FCAP = 44, FUSE = FH - FCAP, FINE = 0.5, COARSE = 3;
  function Fader(p) {
    var min = p.min == null ? -60 : p.min, max = p.max == null ? 10 : p.max;
    var st = useControllable(p.value, p.defaultValue == null ? 0 : p.defaultValue, p.onChange);
    var v = st[0], set = st[1];
    var track = React.useRef(null), cap = React.useRef(null), drag = React.useRef(false);
    function put(n) { set(clamp(snap(n, FINE, min), min, max)); }
    function fromPointer(e) {
      var r = track.current.getBoundingClientRect();
      var y = r.bottom - e.clientY - FCAP / 2;
      put(min + clamp(y / (r.height - FCAP), 0, 1) * (max - min));
    }
    function pos(db) { return FCAP / 2 + (db - min) / (max - min) * FUSE; }
    function name(n) { return n <= min ? MINUS + INF : fmt(n, 1, true); }
    var ticks = [10, 0, -10, -20, -40, -60].filter(function (t) { return t >= min && t <= max; });
    return h('div', { className: cx('sp-fader', p.className) },
      h('div', { className: 'sp-fader-body' },
        h('div', { className: 'sp-fader-scale', 'aria-hidden': 'true' },
          ticks.map(function (t) {
            return h('span', { key: t, className: cx('sp-fader-tick', t === 0 && 'is-unity'), style: { bottom: pos(t) + 'px' } }, t <= min ? MINUS + INF : fmt(t, 0, true));
          })),
        h('div', {
          className: 'sp-fader-track', ref: track,
          onPointerDown: function (e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            drag.current = true;
            track.current.setPointerCapture(e.pointerId);
            cap.current.focus();
            fromPointer(e);
            e.preventDefault();
          },
          onPointerMove: function (e) { if (drag.current) fromPointer(e); },
          onPointerUp: function (e) { drag.current = false; try { track.current.releasePointerCapture(e.pointerId); } catch (x) {} },
          onPointerCancel: function () { drag.current = false; },
          onDoubleClick: function () { put(0); }
        },
          h('span', { className: 'sp-fader-slot' }),
          min < 0 && max > 0 ? h('span', { className: 'sp-fader-unity', style: { bottom: (pos(0) - 1) + 'px' } }) : null,
          h('div', {
            className: 'sp-fader-cap', ref: cap, role: 'slider', tabIndex: 0,
            'aria-label': p.label, 'aria-orientation': 'vertical',
            'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': v,
            'aria-valuetext': v <= min ? 'minus infinity decibels' : fmt(v, 1, true) + ' decibels',
            style: { bottom: ((v - min) / (max - min) * FUSE) + 'px' },
            onKeyDown: function (e) {
              var n = keyValue(e, v, min, max, FINE, COARSE);
              if (n !== null) { e.preventDefault(); put(n); }
            }
          }))),
      h(NumberReadout, {
        value: v, label: p.label + ' level in decibels', unit: 'dB',
        format: name,
        parse: function (s) { return /inf|∞/i.test(s) ? min : parseNum(s); },
        onCommit: put
      }));
  }

  /* ---------- Knob ---------- */
  function polar(a, r) { var t = a * Math.PI / 180; return [28 + r * Math.sin(t), 28 - r * Math.cos(t)]; }
  function arc(a0, a1, r) {
    var s = polar(a0, r), e = polar(a1, r);
    return 'M' + s[0].toFixed(2) + ' ' + s[1].toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 1 ' + e[0].toFixed(2) + ' ' + e[1].toFixed(2);
  }
  function Knob(p) {
    var min = p.min == null ? 0 : p.min, max = p.max == null ? 100 : p.max, step = p.step == null ? 1 : p.step;
    var dec = p.decimals != null ? p.decimals : (String(step).split('.')[1] || '').length;
    var st = useControllable(p.value, p.defaultValue == null ? min : p.defaultValue, p.onChange);
    var v = st[0], set = st[1];
    var drag = React.useRef(null);
    function put(n) { set(clamp(snap(n, step, min), min, max)); }
    var ang = -135 + (v - min) / (max - min) * 270;
    var text = fmt(v, dec, p.signed) + (p.unit ? ' ' + p.unit : '');
    var aria = p['aria-label'] || p.label;
    return h('div', { className: cx('sp-knob-wrap', p.className) },
      p.label ? h('span', { className: 'sp-label' }, p.label) : null,
      h('div', {
        className: 'sp-knob', role: 'slider', tabIndex: 0, 'aria-label': aria,
        'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': v, 'aria-valuetext': text,
        onKeyDown: function (e) {
          var n = keyValue(e, v, min, max, step, (max - min) / 10);
          if (n !== null) { e.preventDefault(); put(n); }
        },
        onPointerDown: function (e) {
          drag.current = { y: e.clientY, v: v };
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.focus();
          e.preventDefault();
        },
        onPointerMove: function (e) {
          if (!drag.current) return;
          put(drag.current.v + (drag.current.y - e.clientY) / (e.shiftKey ? 640 : 160) * (max - min));
        },
        onPointerUp: function () { drag.current = null; },
        onPointerCancel: function () { drag.current = null; },
        onDoubleClick: function () { put(p.defaultValue == null ? min : p.defaultValue); }
      },
        h('svg', { viewBox: '0 0 56 56', width: 56, height: 56, 'aria-hidden': 'true', focusable: 'false' },
          h('path', { className: 'sp-knob-track', d: arc(-135, 135, 25), fill: 'none', strokeWidth: 3, strokeLinecap: 'round' }),
          ang > -134 ? h('path', { className: 'sp-knob-value', d: arc(-135, ang, 25), fill: 'none', strokeWidth: 3, strokeLinecap: 'round' }) : null,
          h('circle', { className: 'sp-knob-body', cx: 28, cy: 28, r: 18, strokeWidth: 2 }),
          h('line', { className: 'sp-knob-pointer', x1: polar(ang, 6)[0], y1: polar(ang, 6)[1], x2: polar(ang, 15)[0], y2: polar(ang, 15)[1], strokeWidth: 3, strokeLinecap: 'round' }))),
      h(NumberReadout, {
        value: v, label: aria + ' value', unit: p.unit,
        format: function (n) { return fmt(n, dec, p.signed); },
        onCommit: put
      }));
  }

  /* ---------- ChannelStrip ---------- */
  function ChannelStrip(p) {
    var num = p.number != null ? 'CH ' + (p.number < 10 ? '0' : '') + p.number : null;
    return h('article', { className: cx('sp-strip', p.className), 'aria-label': (num ? num + ' ' : '') + p.name },
      h('header', { className: 'sp-strip-head' },
        num ? h('span', { className: 'sp-label' }, num) : null,
        h('h3', { className: 'sp-strip-name' }, p.name)),
      h(Knob, { label: 'Gain', 'aria-label': p.name + ' gain', min: 0, max: 60, step: 1, unit: 'dB', decimals: 0,
        value: p.gain, defaultValue: p.defaultGain == null ? 24 : p.defaultGain, onChange: p.onGainChange }),
      h('div', { className: 'sp-strip-toggles', role: 'group', 'aria-label': p.name + ' switches' },
        h(ToggleButton, { kind: 'arm', 'aria-label': 'Record arm', pressed: p.armed, onPressedChange: p.onArmedChange }, 'R'),
        h(ToggleButton, { kind: 'solo', 'aria-label': 'Solo', pressed: p.solo, onPressedChange: p.onSoloChange }, 'S'),
        h(ToggleButton, { kind: 'mute', 'aria-label': 'Mute', pressed: p.muted, onPressedChange: p.onMutedChange }, 'M')),
      h('div', { className: 'sp-strip-body' },
        h(Meter, { label: p.name + ' level', level: p.level }),
        h(Fader, { label: p.name + ' fader', value: p.fader, defaultValue: p.defaultFader, onChange: p.onFaderChange })));
  }

  window.SignalPath = Object.assign(window.SignalPath || {}, {
    Button: Button, ToggleButton: ToggleButton, Meter: Meter, Fader: Fader, Knob: Knob, ChannelStrip: ChannelStrip
  });
})();
