/*!
 * Client Feedback Kit 1.0.0
 * Clients click an element on a website and leave a note. Notes land in your Google Sheet.
 * Copyright (c) 2026 Yersolid Studio. See LICENSE.txt.
 */
(function () {
  'use strict';

  var script = document.currentScript;
  if (!script || window.__clientFeedbackKit) return;
  window.__clientFeedbackKit = true;

  var config = {
    endpoint: script.getAttribute('data-endpoint') || '',
    project: script.getAttribute('data-project') || location.hostname,
    key: script.getAttribute('data-key') || '',
    color: script.getAttribute('data-color') || '#1f5eff',
    always: script.getAttribute('data-always') === 'true'
  };
  var NOTE_TYPES = ['Text', 'Design', 'Bug', 'Question'];
  var MAX_COMMENT = 2000;
  var STORE = 'cfk:' + config.project;
  var REVIEW_FLAG = 'cfk:review';

  // ---------------------------------------------------------------- storage

  function readStore(storage, name, fallback) {
    try {
      var value = storage.getItem(name);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function writeStore(storage, name, value) {
    try {
      storage.setItem(name, JSON.stringify(value));
    } catch (error) {
      // Private browsing can block storage. Notes still send, they are just not remembered.
    }
  }

  // Visitors never see the widget. It appears only after opening a page with ?feedback=1.
  function reviewModeOn() {
    var flag = new URLSearchParams(location.search).get('feedback');
    if (flag === '1') writeStore(sessionStorage, REVIEW_FLAG, true);
    if (flag === '0') writeStore(sessionStorage, REVIEW_FLAG, false);
    if (flag === '1' || flag === '0') return flag === '1';
    return config.always || readStore(sessionStorage, REVIEW_FLAG, false) === true;
  }

  if (!reviewModeOn()) return;

  var notes = readStore(localStorage, STORE, []);
  if (!Array.isArray(notes)) notes = [];
  var reviewer = readStore(localStorage, 'cfk:name', '');

  // ---------------------------------------------------------------- helpers

  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var bytes = crypto.getRandomValues(new Uint8Array(16));
    return Array.prototype.map.call(bytes, function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }

  // The query string is dropped because it can hold personal data or tokens.
  function pageUrl() {
    return location.origin + location.pathname;
  }

  function isUnique(selector) {
    try {
      return document.querySelectorAll(selector).length === 1;
    } catch (error) {
      return false;
    }
  }

  function selectorFor(element) {
    var parts = [];
    var node = element;
    while (node && node.nodeType === 1 && node !== document.documentElement) {
      if (node.id && isUnique('#' + CSS.escape(node.id))) {
        parts.unshift('#' + CSS.escape(node.id));
        break;
      }
      var tag = node.tagName.toLowerCase();
      var twins = node.parentElement
        ? Array.prototype.filter.call(node.parentElement.children, function (child) {
            return child.tagName === node.tagName;
          })
        : [];
      parts.unshift(twins.length > 1 ? tag + ':nth-of-type(' + (twins.indexOf(node) + 1) + ')' : tag);
      if (isUnique(parts.join(' > '))) break;
      node = node.parentElement;
    }
    return parts.join(' > ');
  }

  // Form values are never read: only visible text, alt text or a label.
  function describe(element) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(element.tagName)) {
      return element.getAttribute('aria-label') || element.getAttribute('placeholder') || element.name || '';
    }
    var text = element.getAttribute('alt') || element.innerText || element.getAttribute('aria-label') || '';
    return text.replace(/\s+/g, ' ').trim().slice(0, 120);
  }

  // ---------------------------------------------------------------- network

  // text/plain keeps this a "simple" request, which Apps Script needs because it cannot answer a preflight.
  function send(note) {
    return fetch(config.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ key: config.key, note: note })
    })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.ok) throw new Error(result.error || 'The note was not saved.');
      });
  }

  function refreshStatuses() {
    var ids = notes.filter(function (n) { return n.sent; }).map(function (n) { return n.id; }).slice(-50);
    if (!ids.length || !config.endpoint) return;
    var query = '?key=' + encodeURIComponent(config.key) + '&ids=' + encodeURIComponent(ids.join(','));
    fetch(config.endpoint + query)
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.ok) return;
        notes.forEach(function (n) { if (result.statuses[n.id]) n.status = result.statuses[n.id]; });
        writeStore(localStorage, STORE, notes);
        drawPins();
      })
      .catch(function () { /* Statuses are a nice extra. Reviewing works without them. */ });
  }

  // ---------------------------------------------------------------- interface

  var host = document.createElement('div');
  host.setAttribute('data-client-feedback-kit', '');
  host.style.cssText = 'all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483000';
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML =
    '<style>' +
    ':host{--c:' + (CSS.supports('color', config.color) ? config.color : '#1f5eff') + '}' +
    '*{box-sizing:border-box;font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0}' +
    'button,textarea,input{font:inherit}' +
    'button{cursor:pointer;border:0;border-radius:8px;padding:10px 14px;min-height:44px}' +
    'button:focus-visible,textarea:focus-visible,input:focus-visible{outline:3px solid #ffb020;outline-offset:2px}' +
    '.bar{position:fixed;right:16px;bottom:16px;display:flex;gap:8px;align-items:center;pointer-events:auto;' +
    'background:#14171f;color:#fff;border-radius:12px;padding:8px;box-shadow:0 8px 28px rgba(0,0,0,.28)}' +
    '.bar span{padding:0 8px;max-width:210px}.main{background:var(--c);color:#fff;font-weight:600}' +
    '.quiet{background:transparent;color:inherit}' +
    '.box{position:fixed;border:2px solid var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);border-radius:4px;display:none}' +
    '.card{position:fixed;width:min(340px,calc(100vw - 24px));background:#fff;color:#14171f;border-radius:12px;padding:16px;' +
    'pointer-events:auto;box-shadow:0 16px 48px rgba(0,0,0,.3);display:none;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto}' +
    '.card label{display:block;font-weight:600;margin:0 0 4px}.card textarea,.card input[type=text]{width:100%;border:1px solid #8b92a3;' +
    'border-radius:8px;padding:9px 10px;margin:0 0 12px;background:#fff;color:#14171f;font-size:16px}.card textarea{min-height:92px;resize:vertical}' +
    'fieldset{border:0;padding:0;margin:0 0 12px;display:flex;flex-wrap:wrap;gap:6px}legend{font-weight:600;padding:0;margin:0 0 4px}' +
    '.type{position:relative}.type input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}' +
    '.type span{display:block;padding:7px 11px;border:1px solid #8b92a3;border-radius:999px}' +
    '.type input:checked+span{background:#14171f;border-color:#14171f;color:#fff}' +
    '.type input:focus-visible+span{outline:3px solid #ffb020;outline-offset:2px}' +
    '.row{display:flex;justify-content:flex-end;gap:8px}.msg{color:#b3261e;margin:0 0 10px}.msg:empty{display:none}' +
    '.pin{position:fixed;width:30px;height:30px;min-height:0;padding:0;border-radius:50% 50% 50% 4px;background:var(--c);color:#fff;font-weight:700;' +
    'font-size:13px;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);pointer-events:auto}' +
    '.pin.done{background:#1b7f4b}.pin.unsent{background:#b3261e}' +
    '</style>' +
    '<div class="box"></div><div class="pins"></div>' +
    '<form class="card" role="dialog" aria-label="Leave a note">' +
    '<label for="comment">What should change?</label><textarea id="comment" maxlength="' + MAX_COMMENT + '" required></textarea>' +
    '<fieldset><legend>Type</legend>' +
    NOTE_TYPES.map(function (t, i) {
      return '<label class="type"><input type="radio" name="type" value="' + t + '"' + (i ? '' : ' checked') + '><span>' + t + '</span></label>';
    }).join('') +
    '</fieldset><label for="name">Your name</label><input id="name" type="text" maxlength="80" autocomplete="name" required>' +
    '<p class="msg" role="alert"></p><div class="row"><button type="button" class="quiet" data-act="cancel">Cancel</button>' +
    '<button class="main" type="submit">Send note</button></div></form>' +
    '<div class="bar"><span role="status">Review mode</span><button type="button" class="main" data-act="pick">Leave a note</button></div>';

  var ui = {
    box: root.querySelector('.box'),
    pins: root.querySelector('.pins'),
    card: root.querySelector('.card'),
    comment: root.querySelector('#comment'),
    name: root.querySelector('#name'),
    message: root.querySelector('.msg'),
    submit: root.querySelector('[type=submit]'),
    bar: root.querySelector('.bar'),
    pick: root.querySelector('[data-act=pick]'),
    status: root.querySelector('[role=status]')
  };

  var picking = false;
  var target = null;
  var point = null;

  function say(text) { ui.status.textContent = text; }

  function setPicking(on) {
    picking = on;
    ui.pick.textContent = on ? 'Stop' : 'Leave a note';
    say(on ? 'Click the part you want changed' : 'Review mode');
    document.documentElement.style.cursor = on ? 'crosshair' : '';
    if (!on) ui.box.style.display = 'none';
  }

  function outline(element) {
    var r = element.getBoundingClientRect();
    ui.box.style.cssText = 'display:block;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
  }

  function openCard(x, y) {
    ui.message.textContent = '';
    ui.name.value = reviewer;
    ui.bar.style.display = 'none'; // On a phone the bar would cover the Send button.
    ui.card.style.display = 'block';
    var width = ui.card.offsetWidth;
    var height = ui.card.offsetHeight;
    ui.card.style.left = Math.max(12, Math.min(x + 12, innerWidth - width - 12)) + 'px';
    ui.card.style.top = Math.max(12, Math.min(y + 12, innerHeight - height - 12)) + 'px';
    ui.comment.focus();
  }

  function closeCard() {
    ui.card.style.display = 'none';
    ui.bar.style.display = '';
    ui.box.style.display = 'none';
    ui.comment.value = '';
    target = null;
    ui.pick.focus();
  }

  function drawPins() {
    ui.pins.textContent = '';
    notes.forEach(function (note, index) {
      if (note.page !== pageUrl()) return;
      var element = null;
      try { element = document.querySelector(note.selector); } catch (error) { /* The page changed. */ }
      if (!element) return;
      var r = element.getBoundingClientRect();
      var x = r.left + r.width * note.x;
      var y = r.top + r.height * note.y;
      if (!r.width || x < 0 || y < 0 || x > innerWidth || y > innerHeight) return;
      var pin = document.createElement('button');
      pin.type = 'button';
      var done = note.status === 'Done';
      pin.className = 'pin' + (done ? ' done' : '') + (note.sent ? '' : ' unsent');
      pin.textContent = String(index + 1);
      pin.style.left = x + 'px';
      pin.style.top = y - 30 + 'px';
      var state = note.sent ? note.status || 'New' : 'Not sent. Click to try again';
      pin.title = state + ': ' + note.comment;
      pin.setAttribute('aria-label', 'Note ' + (index + 1) + '. ' + pin.title);
      pin.addEventListener('click', function () {
        if (note.sent) say((index + 1) + '. ' + state + ': ' + note.comment.slice(0, 80));
        else deliver(note);
      });
      ui.pins.appendChild(pin);
    });
  }

  function deliver(note) {
    say('Sending…');
    return send(note).then(function () {
      note.sent = true;
      note.status = 'New';
      say('Note sent. Thank you.');
      return true;
    }, function () {
      say('Not sent. Click the red pin to try again.');
      return false;
    }).then(function (sent) {
      writeStore(localStorage, STORE, notes);
      drawPins();
      return sent;
    });
  }

  function insideWidget(event) { return event.composedPath().indexOf(host) !== -1; }

  document.addEventListener('mousemove', function (event) {
    if (picking && !insideWidget(event) && event.target.nodeType === 1) outline(event.target);
  }, true);

  // Stop links and buttons on the page from firing while the client is choosing an element.
  ['pointerdown', 'mousedown', 'mouseup', 'pointerup'].forEach(function (name) {
    document.addEventListener(name, function (event) {
      if (!picking || insideWidget(event)) return;
      event.stopPropagation();
      if (name === 'mousedown') event.preventDefault();
    }, true);
  });

  function choose(event, x, y) {
    event.preventDefault();
    event.stopPropagation();
    target = event.target;
    var r = target.getBoundingClientRect();
    point = {
      x: r.width ? (x - r.left) / r.width : 0,
      y: r.height ? (y - r.top) / r.height : 0
    };
    setPicking(false);
    outline(target);
    openCard(x, y);
  }

  document.addEventListener('click', function (event) {
    if (picking && !insideWidget(event)) choose(event, event.clientX, event.clientY);
  }, true);

  // Safari on iPhone sends no click for plain text and headings, so taps are read directly. Scrolling still works.
  var tap = null;
  document.addEventListener('touchstart', function (event) {
    var touch = event.touches[0];
    tap = picking && !insideWidget(event) && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }, { capture: true, passive: true });
  document.addEventListener('touchend', function (event) {
    var touch = event.changedTouches[0];
    var start = tap;
    tap = null;
    if (!start || !picking || !event.cancelable) return;
    if (Math.abs(touch.clientX - start.x) > 10 || Math.abs(touch.clientY - start.y) > 10) return;
    choose(event, touch.clientX, touch.clientY);
  }, { capture: true, passive: false });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (target) closeCard();
    else if (picking) setPicking(false);
  }, true);

  // Keep typing inside the card from triggering shortcuts on the page.
  ['keydown', 'keyup', 'keypress'].forEach(function (name) {
    host.addEventListener(name, function (event) { event.stopPropagation(); });
  });

  root.querySelector('[data-act=pick]').addEventListener('click', function () { setPicking(!picking); });
  root.querySelector('[data-act=cancel]').addEventListener('click', closeCard);

  ui.card.addEventListener('submit', function (event) {
    event.preventDefault();
    var comment = ui.comment.value.trim();
    var name = ui.name.value.trim();
    if (!comment || !name) {
      ui.message.textContent = 'Please add a note and your name.';
      return;
    }
    if (!config.endpoint || !config.key) {
      ui.message.textContent = 'Setup is not finished: data-endpoint or data-key is missing.';
      return;
    }
    reviewer = name;
    writeStore(localStorage, 'cfk:name', name);
    var note = {
      id: newId(),
      project: config.project,
      page: pageUrl(),
      selector: selectorFor(target),
      element: describe(target),
      type: ui.card.elements.type.value,
      comment: comment,
      name: name,
      viewport: innerWidth + ' x ' + innerHeight,
      browser: navigator.userAgent.slice(0, 250),
      x: Math.round(point.x * 1000) / 1000,
      y: Math.round(point.y * 1000) / 1000,
      sent: false
    };
    notes.push(note);
    writeStore(localStorage, STORE, notes);
    closeCard();
    drawPins();
    deliver(note);
  });

  var queued = false;
  function redrawSoon() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      drawPins();
      if (target) outline(target);
    });
  }
  addEventListener('scroll', redrawSoon, true);
  addEventListener('resize', redrawSoon);
  addEventListener('load', redrawSoon);

  function start() {
    document.body.appendChild(host);
    drawPins();
    refreshStatuses();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
