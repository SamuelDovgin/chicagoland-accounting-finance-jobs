/* Résumé tools for the career search site.
   - The "Tailored résumé" window on each job card: preview, PDF download, match notes, "add if true" lines.
     It opens only once this browser has the personal details; until then a résumé button asks the questions.
   - Personal details: read from the private folder on the owner's computer, typed in or imported on a device, or
     opened from the encrypted copy in assets/details-lock.js by answering its questions once per browser.
   - The checklist of likely-true additions, and a tool that tailors the résumé to any pasted listing.
   Needs assets/resume-engine.js. The tailoring text for each job loads from assets/tailored-data.js on first use. */
(function () {
  'use strict';
  var E = window.ResumeEngine;
  if (!E || !document.querySelector) return;

  // The site builder puts a content stamp on this script's address; the data file is fetched with the same stamp.
  var VERSION = (function () { var s = document.currentScript, m = s && s.src ? /[?&]v=([^&#]+)/.exec(s.src) : null; return m ? m[1] : '1'; })();
  var PRIV_KEY = 'chicagoland-career-private-v1', CF_KEY = 'chicagoland-career-confirm-v1';
  // On the computer that holds the project the private file can be read; add ?public to the address to see the page as everyone else does.
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !/[?&]public\b/.test(location.search);
  var priv = null, privFrom = '', cf = {}, data = null, dataPromise = null, storageOK = true;
  var cur = null, dlg = null, detailsDlg = null, lastDoc = null, lastLayout = null, timer = 0, ready = Promise.resolve();
  var view = { noAim: false, hl: true };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function add(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(e, x); });
    else e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  function h(tag, attrs) {
    var e = document.createElement(tag), k, i;
    if (attrs) for (k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else if (k === 'checked' || k === 'value' || k === 'hidden' || k === 'disabled' || k === 'open') e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function read(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { storageOK = false; return null; } }
  function write(key, v) { try { if (v == null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch (e) { storageOK = false; } }

  var LEVEL = {
    direct: ['Direct match', 'the same line of work', 4],
    close: ['Close match', 'heavy day-to-day overlap', 3],
    adjacent: ['Adjacent', 'the same skills in a different function', 2],
    reach: ['Reach', 'a level up or a new field; still worth applying', 1]
  };
  var CONFIRM = {};
  E.CONFIRM.forEach(function (c) { CONFIRM[c.k] = c; });
  var GROUPS = [
    ['Education', ['program']],
    ['Work done in the credit jobs', ['aging', 'reports', 'invoices', 'creditapps', 'fraud', 'sales_cs', 'trained']],
    ['Skills and tools', ['spanish_written', 'cash', 'tenkey', 'license', 'erp', 'excel', 'office_more', 'typing', 'extraSkills']],
    ['Lines in your own words', ['extraRep', 'extraAsst']]
  ];

  /* ---------- the encrypted copy of the details ----------
     assets/details-lock.js holds the details sealed with a key made from the answers to its questions. The answers
     are asked once per browser; the key is then kept in this browser, so later visits open the copy by themselves. */
  var LOCK = window.RZ_LOCK && window.RZ_LOCK.ct ? window.RZ_LOCK : null;
  var UNLOCK_KEY = 'chicagoland-career-unlock-v1';
  var subtle = window.crypto && window.crypto.subtle, unlockDlg = null;
  function canUnlock() { return !!(LOCK && subtle && window.TextEncoder && window.TextDecoder); }
  function fromB64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function toB64(buf) { var u = new Uint8Array(buf), s = ''; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function deriveKey(text) {
    return subtle.importKey('raw', new TextEncoder().encode(text), 'PBKDF2', false, ['deriveBits']).then(function (base) {
      return subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: fromB64(LOCK.salt), iterations: LOCK.iter }, base, 256);
    });
  }
  function openLock(bits) {
    return subtle.importKey('raw', bits, { name: 'AES-GCM' }, false, ['decrypt']).then(function (key) {
      return subtle.decrypt({ name: 'AES-GCM', iv: fromB64(LOCK.iv) }, key, fromB64(LOCK.ct));
    }).then(function (plain) { return JSON.parse(new TextDecoder().decode(plain)); });
  }
  function useUnlocked(j) { priv = j; privFrom = 'unlocked'; if (j.confirm && !Object.keys(cf).length) cf = clone(j.confirm); }
  function lockAgain() { write(UNLOCK_KEY, null); if (privFrom === 'unlocked') { priv = null; privFrom = ''; } }

  /* ---------- details and checklist storage ---------- */
  function start() {
    cf = read(CF_KEY) || {};
    priv = read(PRIV_KEY); privFrom = priv ? 'browser' : '';
    if (priv) return Promise.resolve();
    // On the computer that holds the project, read the private file straight from the folder that is never uploaded.
    var fromFile = LOCAL && window.fetch ? fetch('private/candidate.private.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.name) return false;
      priv = j; privFrom = 'file';
      if (j.confirm && !Object.keys(cf).length) cf = clone(j.confirm);
      return true;
    }).catch(function () { return false; }) : Promise.resolve(false);
    // Anywhere else, a browser that answered the questions before keeps the key and opens the copy again.
    return fromFile.then(function (done) {
      var saved = done || !canUnlock() ? null : read(UNLOCK_KEY);
      if (typeof saved !== 'string') return;
      return openLock(fromB64(saved)).then(useUnlocked, function () { write(UNLOCK_KEY, null); });
    });
  }
  function saveCf() { write(CF_KEY, cf); }
  function setPriv(obj) { priv = obj; privFrom = obj ? 'browser' : ''; write(PRIV_KEY, obj); }
  function confirmedCount() { var n = 0; E.CONFIRM.forEach(function (c) { if (c.type === 'bool' ? cf[c.k] === true : String(cf[c.k] || '').trim()) n++; }); return n; }

  function loadData() {
    if (data) return Promise.resolve(data);
    if (!dataPromise) dataPromise = new Promise(function (res) {
      var done = function () { data = window.RZ_DATA || { jobs: {}, families: {} }; res(data); };
      if (window.RZ_DATA) return done();
      var s = h('script', { src: 'assets/tailored-data.js?v=' + VERSION });
      s.onload = done; s.onerror = done;
      document.head.appendChild(s);
    });
    return dataPromise;
  }

  /* ---------- reading a job card ---------- */
  function cardInfo(card) {
    var info = { title: '', company: '', req: '', pref: '', work: '', link: '' };
    if (!card) return info;
    var t = $('h3', card), c = $('.company', card), a = $('.actions a.primary', card);
    info.title = t ? t.textContent.trim() : '';
    info.company = c ? c.textContent.trim() : '';
    info.link = a ? a.href : '';
    $$('.card-research dt', card).forEach(function (dt) {
      var dd = dt.nextElementSibling, k = dt.textContent.trim().toLowerCase();
      if (!dd) return;
      if (k.indexOf('what they look for') === 0) info.req = dd.textContent.trim();
      else if (k.indexOf('preferred') === 0) info.pref = dd.textContent.trim();
      else if (k.indexOf('what the work') === 0) info.work = dd.textContent.trim();
    });
    return info;
  }

  /* ---------- the résumé window ---------- */
  function buildDialog() {
    if (dlg) return dlg;
    var btn = function (cls, label, fn) { return h('button', { type: 'button', class: cls, onclick: fn }, label); };
    dlg = h('dialog', { class: 'rz', 'aria-labelledby': 'rz-title' },
      h('div', { class: 'rz-frame' },
        h('div', { class: 'rz-head' },
          h('div', null, h('div', { class: 'rz-eyebrow', text: 'Tailored résumé' }), h('h2', { id: 'rz-title' }), h('p', { class: 'rz-sub' })),
          h('button', { class: 'rz-x', type: 'button', 'aria-label': 'Close', onclick: function () { closeDialog(dlg); } }, '×')),
        h('div', { class: 'rz-body' },
          h('div', { class: 'rz-main' },
            h('div', { class: 'rz-bar' },
              btn('rz-btn rz-primary', '↓ Download PDF', download),
              btn('rz-btn', 'Open PDF', openPdf),
              btn('rz-btn', 'Copy as text', copyText),
              btn('rz-btn', 'My details', openDetails),
              h('span', { class: 'rz-fitline', role: 'status' })),
            h('div', { class: 'rz-warn', hidden: true }),
            h('div', { class: 'rz-pages' }),
            h('p', { class: 'rz-fine', text: 'The PDF uses one column, standard fonts and real text, so applicant tracking systems can read it. Yellow marks in this preview show words taken from the listing; they are not in the PDF.' })),
          h('div', { class: 'rz-side' }))));
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDialog(dlg); });
    // A close event can arrive late (a hidden page holds it until it is drawn again); ignore it if the window has reopened.
    dlg.addEventListener('close', function () { if (dlg.open) return; cur = null; if (/^#resume=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); });
    if (window.ResizeObserver) new ResizeObserver(function () { schedule(60); }).observe($('.rz-pages', dlg));
    else window.addEventListener('resize', function () { schedule(120); });
    return dlg;
  }
  function openDialog(d) { if (d.open) return; if (d.showModal) d.showModal(); else { d.setAttribute('open', ''); d.classList.add('rz-fallback'); } }
  function closeDialog(d) { if (d.close) d.close(); else d.removeAttribute('open'); }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(draw, ms || 0); }

  function show(t, info) {
    buildDialog();
    cur = { t: t, info: info || {} };
    view.noAim = false;
    $('#rz-title', dlg).textContent = t.title || 'General résumé';
    $('.rz-sub', dlg).textContent = t.company || (t.title ? '' : 'Not aimed at one listing. Open a job card for a version tailored to it.');
    buildSide();
    openDialog(dlg);
    $('.rz-body', dlg).scrollTop = 0; $('.rz-side', dlg).scrollTop = 0;
    draw();
  }

  function hlTerms(t) { return view.hl ? (t.kw || []).map(function (k) { return String(k).toLowerCase(); }).filter(function (k) { return k.length > 2; }) : null; }

  function draw() {
    if (!cur || !dlg || !dlg.open) return;
    var doc = E.compose(cur.t, priv, cf, { noAim: view.noAim }), L = E.layout(doc);
    lastDoc = doc; lastLayout = L;
    var box = $('.rz-pages', dlg), w = Math.max(280, Math.min(box.clientWidth || 600, 860));
    var old = $$('canvas', box);
    L.pages.forEach(function (pg, i) {
      var c = old[i] || box.appendChild(h('canvas', { class: 'rz-page', role: 'img' }));
      c.setAttribute('aria-label', 'Résumé preview, page ' + (i + 1) + ' of ' + L.pages.length);
      E.draw(c, pg, w, hlTerms(cur.t));
    });
    old.slice(L.pages.length).forEach(function (c) { c.remove(); });
    $('.rz-fitline', dlg).textContent = L.pages.length === 1 ? 'Fits on one page' : 'Runs to ' + L.pages.length + ' pages. Untick a line or two to bring it back to one.';
    var warn = $('.rz-warn', dlg);
    warn.hidden = !doc.placeholder;
    // The window opens only with details in this browser, so this shows only when details typed in here leave a gap.
    if (doc.placeholder && !warn.firstChild) add(warn, [
      h('strong', { text: 'Some details are missing. ' }),
      'The name, phone, email or most recent employer is blank in this browser’s details, and a placeholder stands in for it. ',
      h('button', { type: 'button', class: 'rz-link', onclick: openDetails }, 'Fill them in'), '.']);
  }

  function section(title, body, cls) { return h('section', { class: 'rz-sec' + (cls ? ' ' + cls : '') }, title ? h('h3', { text: title }) : null, body); }
  function dots(n) { var o = h('span', { class: 'rz-dots', 'aria-hidden': 'true' }); for (var i = 0; i < 4; i++) o.appendChild(h('i', { class: i < n ? 'on' : '' })); return o; }
  function control(k, labelOverride) {
    var c = CONFIRM[k]; if (!c) return null;
    if (c.type === 'bool') return h('label', { class: 'rz-check' }, h('input', { type: 'checkbox', 'data-cf': k, checked: cf[k] === true }), h('span', null, labelOverride || c.q));
    var input = c.type === 'area' ? h('textarea', { 'data-cf': k, rows: '2', placeholder: c.ph || '' }) : h('input', { type: 'text', 'data-cf': k, placeholder: c.ph || '', autocomplete: 'off' });
    input.value = cf[k] || '';
    return h('label', { class: 'rz-field' }, h('span', null, labelOverride || c.q), input);
  }
  function marked(text, terms) {
    var out = document.createDocumentFragment(), low = text.toLowerCase(), i = 0;
    terms = (terms || []).slice().sort(function (a, b) { return b.length - a.length; });
    while (i < text.length) {
      var best = -1, len = 0;
      terms.forEach(function (k) { var at = low.indexOf(k, i); if (at !== -1 && (best === -1 || at < best)) { best = at; len = k.length; } });
      if (best === -1) { out.appendChild(document.createTextNode(text.slice(i))); break; }
      if (best > i) out.appendChild(document.createTextNode(text.slice(i, best)));
      out.appendChild(h('mark', { text: text.slice(best, best + len) }));
      i = best + len;
    }
    return out;
  }

  function buildSide() {
    var t = cur.t, info = cur.info, side = $('.rz-side', dlg), lv = LEVEL[t.level];
    side.textContent = '';
    if (lv) add(side, h('div', { class: 'rz-level' }, dots(lv[2]), h('b', { text: lv[0] }), h('span', { text: lv[1] })));
    if (t.generic) add(side, h('p', { class: 'rz-note', text: 'Built from the closest base version (' + ((data.families[t.family] || {}).label || 'credit and accounts receivable') + ') with the lines reordered to match this listing. Nothing was added that the résumé does not show.' }));

    if (t.met && t.met.length) add(side, section('What the résumé already covers', h('ul', { class: 'rz-met' }, t.met.map(function (m) { return h('li', { text: m }); }))));
    if (t.kw && t.kw.length) add(side, section('Words from the listing used in this version', [
      h('div', { class: 'rz-kw' }, t.kw.map(function (k) { return h('span', { text: k }); })),
      h('label', { class: 'rz-check rz-small' }, h('input', { type: 'checkbox', checked: view.hl, onchange: function (e) { view.hl = e.target.checked; draw(); } }), h('span', { text: 'Mark them in the preview' }))]));

    var optAll = E.optList(t);
    if (optAll.length) add(side, section('Add if true', [
      h('p', { text: 'Likely true, but not on the original résumé. Tick only what really happened; the line is then added to this and every other résumé where it helps.' }),
      optAll.map(function (o) {
        var c = CONFIRM[o.k] || { q: o.k };
        return h('label', { class: 'rz-check rz-opt' }, h('input', { type: 'checkbox', 'data-cf': o.k, checked: cf[o.k] === true }),
          h('span', null, c.q, h('em', null, (o.to === 'skills' ? 'Adds to Skills: ' : 'Adds under ' + (o.to === 'asst' ? 'Credit Assistant' : 'Credit Representative') + ': ') + '“' + o.t + '”')));
      })]));

    if (t.gaps && t.gaps.length) add(side, section('What the listing asks for that the résumé does not show', [
      h('p', { text: 'None of these is a reason not to apply. Employers often hire people who miss a stated minimum.' }),
      t.gaps.map(function (g) {
        var c = g.k && CONFIRM[g.k], extra = null;
        if (g.k === 'earlier') extra = h('button', { type: 'button', class: 'rz-link', onclick: openDetails }, 'Add an earlier job to my details');
        else if (c && c.type !== 'bool') extra = control(g.k);
        return h('div', { class: 'rz-gap' }, h('b', { text: g.g }), h('p', { text: g.how }), extra);
      })]));

    if (t.screen && t.screen.length) add(side, section('Before you apply', h('ul', { class: 'rz-screen' }, t.screen.map(function (s) { return h('li', { text: s }); }))));

    var extras = [];
    if (t.aim) extras.push(h('label', { class: 'rz-check' }, h('input', { type: 'checkbox', checked: !view.noAim, onchange: function (e) { view.noAim = !e.target.checked; draw(); } }), h('span', { text: 'Name this job in the summary (“' + t.aim + '”)' })));
    if (info.req || info.work) {
      var terms = (t.kw || []).map(function (k) { return String(k).toLowerCase(); });
      extras.push(h('details', { class: 'rz-more' }, h('summary', { text: 'What the listing asks for (as archived)' }),
        info.req ? [h('h4', { text: 'They look for' }), h('p', null, marked(info.req, terms))] : null,
        info.pref ? [h('h4', { text: 'Preferred' }), h('p', null, marked(info.pref, terms))] : null,
        info.work ? [h('h4', { text: 'The work' }), h('p', null, marked(info.work, terms))] : null,
        info.link ? h('p', null, h('a', { href: info.link, target: '_blank', rel: 'noopener noreferrer' }, 'Open the listing ↗')) : null));
    }
    var prov = function (title, list) {
      return [h('h4', { text: title }), h('ul', { class: 'rz-prov' }, (list || []).map(function (b) {
        return h('li', null, h('span', { text: b.t }), (b.s || []).map(function (id) { return h('em', { text: (E.ORIGINAL.test(id) ? 'Original line: ' : 'Confirmed fact: ') + (E.SOURCE[id] || id) }); }));
      }))];
    };
    extras.push(h('details', { class: 'rz-more' }, h('summary', { text: 'Where each line comes from' }),
      h('p', { text: 'Every line rests on a line of the original résumé or on a fact the candidate confirmed on December 7, 2026. Only the wording and the order change.' }),
      prov('Credit Representative', t.rep), prov('Credit Assistant', t.asst)));
    add(side, section('Options and sources', extras));
  }

  /* ---------- actions ---------- */
  function pdfBlob() {
    if (!lastDoc) return null;
    var bytes = E.toPDF(lastLayout, { title: lastDoc.name + ' - Resume', author: lastDoc.name, subject: lastDoc.job.title || 'Resume' });
    return new Blob([bytes], { type: 'application/pdf' });
  }
  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob), a = h('a', { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function flash(msg) { var f = $('.rz-fitline', dlg); if (!f) return; f.textContent = msg; clearTimeout(flash.t); flash.t = setTimeout(draw, 2600); }
  function download() { var b = pdfBlob(); if (b) { saveBlob(b, E.fileName(lastDoc)); flash('Saved ' + E.fileName(lastDoc)); } }
  function openPdf() {
    var b = pdfBlob(); if (!b) return;
    var url = URL.createObjectURL(b), w = window.open(url, '_blank');
    if (!w) saveBlob(b, E.fileName(lastDoc));
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  function copyText() {
    if (!lastDoc) return;
    var text = E.toText(lastDoc), ok = function () { flash('Copied. Paste it into a form that asks for the résumé as text.'); };
    var manual = function () {
      var ta = h('textarea', { class: 'rz-copybox' }); ta.value = text; dlg.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { flash('Copy is blocked here. Use Download PDF instead.'); }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, manual); else manual();
  }

  /* ---------- opening ---------- */
  // A résumé shows only with the personal details. In a browser without them, a résumé button asks the questions;
  // the résumé, its PDF and its match notes open once they are answered, and "Not now" closes without showing one.
  // A browser that cannot open the encrypted copy is told so and offered the details form instead.
  function gate(go) { ready.then(function () { if (priv) go(); else if (canUnlock()) openUnlock(go); else openNoDetails(go); }); }
  function openJob(id, card) {
    loadData().then(function (d) {
      var info = cardInfo(card), t = d.jobs[id];
      if (t) { t = clone(t); t.title = t.title || info.title; t.company = t.company || info.company; }
      else t = E.generic([info.req, info.pref, info.work].join(' '), info.title, info.company, d.families);
      gate(function () { show(t, info); });
    });
  }
  function openGeneral() {
    loadData().then(function (d) {
      var t = clone(d.families.credit || {}); t.title = ''; t.company = ''; t.aim = '';
      gate(function () { show(t, {}); });
    });
  }
  function openPasted(title, company, listing) {
    loadData().then(function (d) { var t = E.generic(listing, title, company, d.families); gate(function () { show(t, { req: listing }); }); });
  }

  /* ---------- the questions that open the encrypted details ---------- */
  function openUnlock(after) {
    if (!canUnlock() || (unlockDlg && unlockDlg.open)) return;
    if (unlockDlg) unlockDlg.remove();
    var finished = false, msg = h('p', { class: 'rz-note rz-unlock-msg', role: 'status', 'aria-live': 'polite' });
    // Birthdays use the browser's own date picker (the calendar and wheels on an iPhone). A browser without one
    // shows a text box instead, and the engine reads any usual way of writing the date.
    var clear = function () { msg.textContent = ''; msg.classList.remove('rz-bad'); };
    var inputs = LOCK.q.map(function (q, i) {
      var date = q.type === 'date';
      return h('input', { type: date ? 'date' : 'text', name: 'rz-answer-' + i, autocomplete: 'off', autocapitalize: date ? null : 'none', autocorrect: date ? null : 'off', spellcheck: date ? null : 'false',
        min: date ? '1900-01-01' : null, max: date ? new Date().toISOString().slice(0, 10) : null,
        placeholder: date ? 'Month, day and year' : '', oninput: clear, onchange: clear });
    });
    var submit = h('button', { type: 'submit', class: 'rz-btn rz-primary' }, 'Open my details');
    // Only the right answers go on to the résumé; "Not now", the close button and Escape just close the questions.
    var finish = function (opened) { if (finished) return; finished = true; closeDialog(unlockDlg); if (opened && after) after(); };
    var notNow = function () { finish(false); };
    var say = function (text, bad) { msg.textContent = text; msg.classList.toggle('rz-bad', !!bad); };
    var form = h('form', { class: 'rz-form rz-unlock-form', method: 'dialog' },
      LOCK.q.map(function (q, i) { return h('label', { class: 'rz-field' }, h('span', { text: q.q }), inputs[i]); }),
      h('p', { class: 'rz-note', text: 'Capital letters don’t matter. Tap a birthday box to pick the date.' }),
      h('div', { class: 'rz-formbar' }, submit, h('button', { type: 'button', class: 'rz-btn', onclick: notNow }, 'Not now'), msg));
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var k = E.answerKey(LOCK.q, inputs.map(function (i) { return i.value; }));
      if (k.bad) {
        var q = LOCK.q[k.bad[0]];
        say(q.type === 'date' && inputs[k.bad[0]].value.trim() ? 'The date for “' + q.q + '” needs the month, day and year.' : 'Answer all ' + LOCK.q.length + ' questions.', true);
        inputs[k.bad[0]].focus();
        return;
      }
      submit.disabled = true; say('Checking…');
      var bits = null;
      deriveKey(k.text).then(function (b) { bits = b; return openLock(b); }).then(function (j) {
        write(UNLOCK_KEY, toB64(bits));
        useUnlocked(j);
        refresh(); buildChecklist();
        finish(true);
      }, function () {
        submit.disabled = false;
        say('Those answers don’t open the details. Check the spelling and the dates.', true);
      });
    });
    unlockDlg = h('dialog', { class: 'rz rz-unlock', 'aria-labelledby': 'rz-unlock-title' }, h('div', { class: 'rz-frame' },
      h('div', { class: 'rz-head' }, h('div', null, h('div', { class: 'rz-eyebrow', text: 'Asked once in each browser' }), h('h2', { id: 'rz-unlock-title', tabindex: '-1', autofocus: true, text: 'Open the résumés' }),
        h('p', { class: 'rz-sub', text: 'The résumés show only with the real name, contact line, employer and schools, which are on this site in encrypted form. Answer these questions to open them in this browser.' })),
        h('button', { class: 'rz-x', type: 'button', 'aria-label': 'Close', onclick: notNow }, '×')),
      h('div', { class: 'rz-body rz-single' }, form)));
    unlockDlg.addEventListener('cancel', function (e) { e.preventDefault(); notNow(); });
    document.body.appendChild(unlockDlg);
    // Leave the mobile keyboard closed until the user taps an answer field.
    openDialog(unlockDlg);
    if (!unlockDlg.showModal) $('#rz-unlock-title', unlockDlg).focus({ preventScroll: true });
  }

  // A browser that cannot open the encrypted copy (no copy on the page, or no Web Crypto, as on a plain-http address)
  // gets no résumé either: it can type the details in on this device, and the résumé then opens.
  function openNoDetails(go) {
    if (unlockDlg) unlockDlg.remove();
    var close = function () { closeDialog(unlockDlg); };
    unlockDlg = h('dialog', { class: 'rz rz-unlock', 'aria-labelledby': 'rz-unlock-title' }, h('div', { class: 'rz-frame' },
      h('div', { class: 'rz-head' }, h('div', null, h('div', { class: 'rz-eyebrow', text: 'Tailored résumé' }), h('h2', { id: 'rz-unlock-title', text: 'The résumés need the real details' }),
        h('p', { class: 'rz-sub', text: LOCK
          ? 'They are on this site only in encrypted form, and this browser cannot open it; a current browser on the site’s https address can. They can also be typed in on this device, where they stay in this browser.'
          : 'Type them in on this device, or import a details file on the Profile & résumé tab. They stay in this browser.' })),
        h('button', { class: 'rz-x', type: 'button', 'aria-label': 'Close', onclick: close }, '×')),
      h('div', { class: 'rz-body rz-single' }, h('div', { class: 'rz-formbar' },
        h('button', { type: 'button', class: 'rz-btn rz-primary', onclick: function () { close(); openDetails(go); } }, 'Add my details'),
        h('button', { type: 'button', class: 'rz-btn', onclick: close }, 'Close')))));
    document.body.appendChild(unlockDlg);
    openDialog(unlockDlg);
  }

  /* ---------- personal details editor ---------- */
  var FIELDS = [
    ['Contact line', [['name', 'Full name'], ['phone', 'Phone'], ['email', 'Email'], ['city', 'City and state'], ['linkedin', 'LinkedIn or website (optional)']]],
    ['Most recent job', [['jobs.rep.title', 'Title'], ['jobs.rep.employer', 'Employer'], ['jobs.rep.location', 'Location'], ['jobs.rep.start', 'Start (month and year)'], ['jobs.rep.end', 'End (month and year)']]],
    ['Job before that', [['jobs.asst.title', 'Title'], ['jobs.asst.employer', 'Employer'], ['jobs.asst.location', 'Location'], ['jobs.asst.start', 'Start'], ['jobs.asst.end', 'End']]],
    ['Education, most recent', [['education.0.school', 'School'], ['education.0.location', 'Location'], ['education.0.dates', 'Dates'], ['education.0.detail', 'Program or note (optional)']]],
    ['Education, earlier', [['education.1.school', 'School'], ['education.1.location', 'Location'], ['education.1.dates', 'Dates'], ['education.1.detail', 'Note (a high school left blank prints “High School Diploma”)']]]
  ];
  function getPath(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function setPath(o, p, v) {
    var ks = p.split('.'), a = o;
    ks.slice(0, -1).forEach(function (k, i) { if (a[k] == null) a[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; a = a[k]; });
    a[ks[ks.length - 1]] = v;
  }
  function earlierRow(e) {
    e = e || {};
    var f = function (k, label, wide) { var i = h('input', { type: 'text', 'data-e': k, autocomplete: 'off' }); i.value = e[k] || ''; return h('label', { class: 'rz-field' + (wide ? ' wide' : '') }, h('span', { text: label }), i); };
    var ta = h('textarea', { 'data-e': 'bullets', rows: '3', placeholder: 'One line per duty, in your own words' });
    ta.value = Array.isArray(e.bullets) ? e.bullets.join('\n') : (e.bullets || '');
    var row = h('div', { class: 'rz-earlier' }, f('title', 'Title'), f('employer', 'Employer'), f('location', 'Location'), f('start', 'Start'), f('end', 'End'),
      h('label', { class: 'rz-field wide' }, h('span', { text: 'What you did' }), ta),
      h('button', { type: 'button', class: 'rz-link', onclick: function () { row.remove(); } }, 'Remove this job'));
    return row;
  }
  function openDetails(then) {
    then = typeof then === 'function' ? then : null;   // also used directly as a click handler, which passes the event
    if (detailsDlg) detailsDlg.remove();
    var src = priv || {}, form = h('form', { class: 'rz-form', method: 'dialog' });
    FIELDS.forEach(function (g) {
      add(form, h('fieldset', null, h('legend', { text: g[0] }), g[1].map(function (f) {
        var i = h('input', { type: f[0] === 'email' ? 'email' : 'text', name: f[0], autocomplete: 'off' });
        i.value = getPath(src, f[0]) || (/\.title$/.test(f[0]) ? getPath(E.PLACEHOLDER, f[0]) : '') || '';
        return h('label', { class: 'rz-field' }, h('span', { text: f[1] }), i);
      })));
    });
    var earlier = h('div', { class: 'rz-earlier-list' }, (src.earlier || []).map(earlierRow));
    add(form, h('fieldset', null, h('legend', { text: 'Earlier jobs (optional)' }),
      h('p', { class: 'rz-note', text: 'The original résumé starts in 2024. A job before that, such as retail, food service or a call center, shows a longer work history and can cover cash handling or customer service.' }),
      earlier, h('button', { type: 'button', class: 'rz-btn', onclick: function () { earlier.appendChild(earlierRow()); } }, '+ Add an earlier job')));
    var msg = h('p', { class: 'rz-note', role: 'status' });
    add(form, h('div', { class: 'rz-formbar' }, h('button', { type: 'submit', class: 'rz-btn rz-primary' }, 'Save on this device'),
      h('button', { type: 'button', class: 'rz-btn', onclick: function () { closeDialog(detailsDlg); } }, 'Cancel'), msg));
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var o = { version: 1, jobs: { rep: {}, asst: {} }, education: [], earlier: [] };
      $$('input[name]', form).forEach(function (i) { setPath(o, i.name, i.value.trim()); });
      o.education = (o.education || []).filter(function (e) { return e && e.school; });
      $$('.rz-earlier', form).forEach(function (row) {
        var e = {}; $$('[data-e]', row).forEach(function (i) { e[i.getAttribute('data-e')] = i.value.trim(); });
        if (e.title) { e.bullets = e.bullets ? e.bullets.split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean) : []; o.earlier.push(e); }
      });
      if (!o.name) { msg.textContent = 'Add at least the name.'; return; }
      setPriv(o);
      closeDialog(detailsDlg);
      refresh();
      if (then) then();
    });
    detailsDlg = h('dialog', { class: 'rz rz-details', 'aria-labelledby': 'rz-details-title' }, h('div', { class: 'rz-frame' },
      h('div', { class: 'rz-head' }, h('div', null, h('div', { class: 'rz-eyebrow', text: 'Kept in this browser only' }), h('h2', { id: 'rz-details-title', text: 'My details' }),
        h('p', { class: 'rz-sub', text: 'These fill in the name, contact line, employer, schools and dates on every résumé. They are stored on this device and are never uploaded or published.' })),
        h('button', { class: 'rz-x', type: 'button', 'aria-label': 'Close', onclick: function () { closeDialog(detailsDlg); } }, '×')),
      h('div', { class: 'rz-body rz-single' }, form)));
    document.body.appendChild(detailsDlg);
    openDialog(detailsDlg);
  }
  function exportDetails() {
    var o = clone(priv || {}); delete o._about; o.version = 1; o.confirm = clone(cf);
    saveBlob(new Blob([JSON.stringify(o, null, 2)], { type: 'application/json' }), 'candidate.private.json');
  }
  function importDetails(file, status) {
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result);
        if (!o || typeof o !== 'object' || !(o.name || o.jobs)) throw new Error('shape');
        if (o.confirm && typeof o.confirm === 'object') { cf = o.confirm; saveCf(); }
        delete o.confirm; delete o._about;
        setPriv(o); refresh(); buildChecklist();
      } catch (e) { if (status) status.textContent = 'That file could not be read. Choose the candidate.private.json file.'; }
    };
    r.readAsText(file);
  }

  /* ---------- the Profile & résumé tab ---------- */
  function buildPrivateBox() {
    var box = $('#rz-private'); if (!box) return;
    box.textContent = '';
    var status = h('p', { class: 'rz-note', role: 'status' });
    var file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: function (e) { if (e.target.files[0]) importDetails(e.target.files[0], status); e.target.value = ''; } });
    var forget = h('button', { type: 'button', class: 'rz-btn rz-danger', onclick: function () {
      if (forget.getAttribute('data-armed')) { setPriv(null); lockAgain(); cf = {}; saveCf(); start().then(function () { refresh(); buildChecklist(); }); }
      else { forget.setAttribute('data-armed', '1'); forget.textContent = 'Press again to erase details and checklist from this device'; }
    } }, 'Forget on this device');
    var relock = h('button', { type: 'button', class: 'rz-btn rz-danger', onclick: function () { lockAgain(); cf = read(CF_KEY) || {}; refresh(); buildChecklist(); } }, 'Lock again in this browser');
    var has = !!(priv && priv.name);
    add(box, [
      h('h3', { text: 'Personal details on this device' }),
      h('p', { text: has ? (privFrom === 'file'
        ? 'Loaded from the private folder on this computer (private/candidate.private.json). That folder is never uploaded, so this block appears only here.'
        : privFrom === 'unlocked'
        ? 'Opened from the encrypted copy on the site by answering the questions, and kept in this browser until it is locked again. Edits saved here stay in this browser only.'
        : 'Saved in this browser only. They are not part of the published page and are never uploaded.')
        : 'None in this browser, so the résumés stay closed. ' + (canUnlock()
          ? 'The real details are on this site only in encrypted form: answer the questions once in this browser to open them and the résumés, or type them in or import a details file.'
          : 'Type them in or import a details file to open the résumés; the details then stay in this browser only.') + (storageOK ? '' : ' This browser is blocking storage, so details will last only until the page is closed.') }),
      has ? h('dl', { class: 'rz-facts' }, [
        ['Name', priv.name], ['Contact', [priv.phone, priv.email, priv.city].filter(Boolean).join(' · ')],
        ['Most recent job', jobLine('rep')], ['Job before that', jobLine('asst')],
        ['Education', (priv.education || []).map(function (e) { return [e.school, e.dates, e.detail].filter(Boolean).join(', '); }).join(' · ')],
        (priv.earlier || []).length ? ['Earlier jobs', priv.earlier.map(function (e) { return [e.title, e.employer].filter(Boolean).join(', '); }).join(' · ')] : null
      ].filter(Boolean).map(function (r) { return [h('dt', { text: r[0] }), h('dd', { text: r[1] || 'Not given' })]; })) : null,
      h('div', { class: 'rz-actions' },
        !has && canUnlock() ? h('button', { type: 'button', class: 'rz-btn rz-primary', onclick: function () { openUnlock(null); } }, 'Answer the questions') : null,
        h('button', { type: 'button', class: 'rz-btn' + (has || !canUnlock() ? ' rz-primary' : ''), onclick: openDetails }, has ? 'Edit details' : 'Add my details'),
        h('button', { type: 'button', class: 'rz-btn', onclick: function () { file.click(); } }, 'Import a details file'),
        has ? h('button', { type: 'button', class: 'rz-btn', onclick: exportDetails }, 'Export details file') : null,
        privFrom === 'browser' ? forget : null, privFrom === 'unlocked' ? relock : null, file),
      status]);
  }
  function jobLine(k) { var j = (priv.jobs || {})[k] || {}; return [j.title, j.employer, j.location, [j.start, j.end].filter(Boolean).join(' – ')].filter(Boolean).join(', '); }

  function buildChecklist() {
    var box = $('#rz-checklist'); if (!box) return;
    box.textContent = '';
    add(box, [
      h('h3', { text: 'Add if true: the checklist' }),
      h('p', { text: 'These are things a credit representative very often does that the original résumé does not spell out. Each one ticked adds a matching line, in the listing’s own words, to every tailored résumé where that listing asks for it. Tick only what really happened: anything on a résumé can come up in an interview or a reference check.' }),
      h('p', { text: 'Customer phone calls, collections on past-due balances, disputes and deductions, posting payments and Spanish with customers were confirmed on December 7, 2026. They are already written into every résumé whose listing asks for them, so they are not on this list.' }),
      h('p', { class: 'rz-count', role: 'status' }),
      GROUPS.map(function (g) { return h('fieldset', null, h('legend', { text: g[0] }), g[1].map(function (k) { return control(k); })); })]);
    updateCount();
  }
  function updateCount() { var c = $('#rz-checklist .rz-count'); if (c) c.textContent = confirmedCount() + ' of ' + E.CONFIRM.length + ' filled in. Saved in this browser only.'; }

  function buildPaste() {
    var box = $('#rz-paste'); if (!box) return;
    box.textContent = '';
    var title = h('input', { type: 'text', placeholder: 'Job title', autocomplete: 'off' }), company = h('input', { type: 'text', placeholder: 'Company', autocomplete: 'off' });
    var text = h('textarea', { rows: '7', placeholder: 'Paste the requirements and duties from any job listing' }), status = h('p', { class: 'rz-note', role: 'status' });
    add(box, [
      h('h3', { text: 'Tailor the résumé to any other listing' }),
      h('p', { text: 'For a job that is not on these lists. Paste the listing and the page picks the closest base version, puts the most relevant lines first, and shows which of the listing’s requirements the résumé supports and which it does not. Nothing is sent anywhere; it runs in this browser.' }),
      h('div', { class: 'rz-grid2' }, h('label', { class: 'rz-field' }, h('span', { text: 'Job title' }), title), h('label', { class: 'rz-field' }, h('span', { text: 'Company' }), company)),
      h('label', { class: 'rz-field' }, h('span', { text: 'Listing text' }), text),
      h('div', { class: 'rz-actions' }, h('button', { type: 'button', class: 'rz-btn rz-primary', onclick: function () {
        if (text.value.trim().length < 80) { status.textContent = 'Paste the requirements and duties first (a few sentences at least).'; return; }
        status.textContent = ''; openPasted(title.value, company.value, text.value);
      } }, 'Build the tailored résumé'),
      h('button', { type: 'button', class: 'rz-btn', onclick: openGeneral }, 'Preview the general résumé')),
      status]);
  }

  function refresh() { buildPrivateBox(); updateCount(); if (dlg && dlg.open) draw(); }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rz],[data-rz-general],[data-rz-details]');
    if (!b) return;
    e.preventDefault();
    if (b.hasAttribute('data-rz-general')) openGeneral();
    else if (b.hasAttribute('data-rz-details')) openDetails();
    else openJob(b.getAttribute('data-rz'), b.closest('.item'));
  });
  function onCf(e) {
    var el = e.target, k = el.getAttribute && el.getAttribute('data-cf');
    if (!k) return;
    var v = el.type === 'checkbox' ? el.checked : el.value;
    if (v === false || v === '') delete cf[k]; else cf[k] = v;
    saveCf();
    $$('[data-cf="' + k + '"]').forEach(function (o) { if (o === el) return; if (o.type === 'checkbox') o.checked = v === true; else o.value = v || ''; });
    updateCount();
    schedule(el.type === 'checkbox' ? 0 : 250);
  }
  document.addEventListener('change', onCf);
  document.addEventListener('input', function (e) { if (e.target.type !== 'checkbox') onCf(e); });

  function fromHash() {
    var m = /^#resume=([\w-]+)$/.exec(location.hash);
    if (!m) return;
    var card = $('[data-panel]:not([data-view]) .item[data-id="' + m[1] + '"]');
    if (card) openJob(m[1], card);
  }

  ready = start();
  ready.then(function () {
    buildPrivateBox(); buildChecklist(); buildPaste(); fromHash();
    window.addEventListener('hashchange', fromHash);
  });
  window.ResumeTools = { openJob: openJob, openGeneral: openGeneral, openDetails: openDetails, openUnlock: function () { openUnlock(null); } };
})();
