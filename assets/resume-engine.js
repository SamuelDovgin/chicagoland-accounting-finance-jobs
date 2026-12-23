/* Résumé engine for the career search site.
   Composes a résumé tailored to one job, lays it out on US Letter pages, draws a preview on a canvas and
   writes a real PDF (selectable text, standard fonts, single column) with no outside libraries.
   Runs in the browser as window.ResumeEngine and in Node through require(). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ResumeEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Helvetica advance widths per 1000 units for WinAnsi codes 32–255 (regular and bold).
     Helvetica-Oblique shares the regular widths. Source: the Adobe core-font metrics. */
  var W = { r: [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,0,556,0,222,556,333,1000,556,556,333,1000,667,333,1000,0,611,0,0,222,222,333,333,350,556,1000,333,1000,500,333,944,0,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,0,0,333,556,537,278,333,0,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],
            b: [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,0,556,0,278,556,500,1000,556,556,333,1000,667,333,1000,0,611,0,0,278,278,500,500,350,556,1000,333,1000,556,333,944,0,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,0,0,333,611,556,278,333,0,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556] };

  var CP1252 = { '\u20ac': 128, '\u201a': 130, '\u0192': 131, '\u201e': 132, '\u2026': 133, '\u2020': 134, '\u2021': 135, '\u02c6': 136, '\u2030': 137, '\u0160': 138, '\u2039': 139, '\u0152': 140, '\u017d': 142, '\u2018': 145, '\u2019': 146, '\u201c': 147, '\u201d': 148, '\u2022': 149, '\u2013': 150, '\u2014': 151, '\u02dc': 152, '\u2122': 153, '\u0161': 154, '\u203a': 155, '\u0153': 156, '\u017e': 158, '\u0178': 159 };

  function code(ch) {
    var c = ch.charCodeAt(0);
    if (c < 128) return c >= 32 ? c : 32;
    if (c >= 160 && c <= 255) return c;
    return CP1252[ch] || 63;
  }
  function clean(s) {
    s = String(s == null ? '' : s);
    if (s.normalize) s = s.normalize('NFC');
    return s.replace(/[\u2192\u2794]/g, '-').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function width(s, f, z) {
    var t = f === 'b' ? W.b : W.r, w = 0;
    for (var i = 0; i < s.length; i++) w += t[code(s[i]) - 32] || 556;
    return w * z / 1000;
  }

  /* ---------- the source résumé, with nothing that identifies the person ---------- */
  var SOURCE = {
    R1: 'Manage a portfolio of high-value B2B accounts, including million-dollar and multiple six-figure accounts, monitoring balances, payment activity, credit limits, and order releases.',
    R2: 'Conduct outbound communications regarding account statements, balances, payments, and account inquiries.',
    R3: 'Handle inbound credit inquiries and resolve customer account concerns professionally and efficiently.',
    R4: 'Reconcile accounts to ensure accurate balances, transactions, and account records.',
    R5: 'Assist with credit limit increase requests while providing guidance on credit requirements and terms.',
    R6: 'Respond to inquiries regarding Net Terms, payment terms, credit policies, and account status.',
    R7: 'Research and resolve account discrepancies while maintaining accurate documentation.',
    A1: 'Monitored credit holds and reviewed Net 30 B2B accounts to determine order-release eligibility.',
    A2: 'Reviewed account balances and credit information to support timely order-release decisions.',
    A3: 'Supported Credit Representatives with account reviews, credit inquiries, and daily credit operations.',
    A4: 'Handled inbound credit inquiries regarding account balances, payment information, credit holds, and account status.',
    A5: "Managed the department's credit inbox, responding to customer and internal inquiries.",
    A6: 'Maintained accurate account information while adhering to credit policies and procedures.',
    /* Not on the original résumé: confirmed by the candidate on December 7, 2026. */
    A7: 'Reconciled accounts and researched discrepancies as Credit Assistant too (confirmed December 7, 2026).',
    phone: 'Customer phone calls, in and out, about balances, payments and orders (confirmed December 7, 2026).',
    collections: 'Collections on past-due balances: asked customers to pay and got payment promises (confirmed December 7, 2026).',
    disputes: 'Researched short payments, deductions and billing disputes (confirmed December 7, 2026).',
    cashapp: 'Posted customer payments, applying them to invoices (cash application) (confirmed December 7, 2026).',
    spanish: 'Used Spanish with customers at work (confirmed December 7, 2026).'
  };
  var ORIGINAL = /^(R[1-7]|A[1-6])$/;

  /* Shown when the private details are not loaded in this browser. */
  var PLACEHOLDER = {
    name: 'Your Name', phone: '(000) 000-0000', email: 'name@email.com', city: 'City, ST',
    jobs: {
      rep: { title: 'Credit Representative', employer: 'National wholesale apparel distributor', location: 'Illinois', start: '2025', end: '2026' },
      asst: { title: 'Credit Assistant', employer: 'National wholesale apparel distributor', location: 'Illinois', start: '2024', end: '2025' }
    },
    education: [
      { school: 'Community college', location: '', dates: '2026', detail: '' },
      { school: 'High school', location: '', dates: '', detail: 'High School Diploma' }
    ]
  };

  /* The checklist of things that are likely true but not on the résumé. Nothing here is used until ticked.
     Phone work, collections, disputes and deductions, posting payments and Spanish with customers were confirmed on
     December 7, 2026. They are facts now, written into the tailored wording itself, so they are not on this list. */
  var CONFIRM = [
    { k: 'aging', type: 'bool', q: 'I worked from an aging report to see which accounts were past due.' },
    { k: 'reports', type: 'bool', q: 'I prepared or ran account or credit reports.' },
    { k: 'invoices', type: 'bool', q: 'I sent invoice copies or answered invoice and billing questions.' },
    { k: 'creditapps', type: 'bool', q: 'I reviewed new-customer credit applications, references or credit reports.' },
    { k: 'fraud', type: 'bool', q: 'I flagged or reviewed orders or accounts that looked suspicious or fraudulent.' },
    { k: 'sales_cs', type: 'bool', q: 'I worked with Sales and Customer Service reps on held orders and account issues.' },
    { k: 'trained', type: 'bool', q: 'I trained or helped onboard newer team members.' },
    { k: 'spanish_written', type: 'bool', q: 'I can write professional emails in Spanish.' },
    { k: 'cash', type: 'bool', q: 'I have handled cash or balanced a cash drawer in any job.' },
    { k: 'tenkey', type: 'bool', q: 'I can use a 10-key number pad by touch.' },
    { k: 'erp', type: 'text', q: 'The order, credit or accounting system I used (exact name)', ph: 'for example NetSuite, SAP, an in-house system' },
    { k: 'excel', type: 'text', q: 'Excel functions I really use', ph: 'for example VLOOKUP, pivot tables, filters, SUMIF' },
    { k: 'office_more', type: 'text', q: 'Other software I use comfortably', ph: 'for example Microsoft Teams, PowerPoint, Google Sheets' },
    { k: 'typing', type: 'text', q: 'Typing speed in words per minute (take a free online test first)', ph: 'for example 55' },
    { k: 'program', type: 'text', q: 'College program and expected completion', ph: 'for example Associate in Science, Business, expected May 2028' },
    { k: 'license', type: 'bool', q: 'I have a valid driver’s license.' },
    { k: 'extraSkills', type: 'text', q: 'Other true skills to list (separate with commas)', ph: '' },
    { k: 'extraRep', type: 'area', q: 'Extra bullet for the Credit Representative job, in your own words (one per line). A number you can back up works well.', ph: 'for example: Managed a portfolio of 120 B2B accounts.' },
    { k: 'extraAsst', type: 'area', q: 'Extra bullet for the Credit Assistant job (one per line)', ph: '' }
  ];

  /* Lines used when a key is ticked and the job's own tailoring has no line for it. */
  var OPT_LINES = {
    aging: { t: 'Reviewed the accounts receivable aging to prioritize follow-up on open balances.', to: 'rep' },
    reports: { t: 'Prepared account and credit reports.', to: 'rep' },
    invoices: { t: 'Sent invoice copies and answered customers\u2019 invoice and billing questions.', to: 'rep' },
    creditapps: { t: 'Reviewed new-customer credit applications, references and credit reports under credit policy.', to: 'rep' },
    fraud: { t: 'Flagged and reviewed orders and accounts that showed signs of possible fraud.', to: 'rep' },
    sales_cs: { t: 'Worked with Sales and Customer Service representatives to resolve held orders and account issues.', to: 'rep' },
    trained: { t: 'Trained newer team members on credit procedures.', to: 'rep' },
    spanish_written: { t: 'Written and spoken Spanish', to: 'skills' },
    cash: { t: 'Cash handling', to: 'skills' }
  };
  /* The job's own lines, plus a general line for any yes/no gap key the job has no line for. */
  function optList(t) {
    var out = (t.opt || []).slice(), seen = {};
    out.forEach(function (o) { seen[o.k] = 1; });
    (t.gaps || []).forEach(function (g) {
      if (g.k && OPT_LINES[g.k] && !seen[g.k]) { seen[g.k] = 1; out.push({ k: g.k, t: OPT_LINES[g.k].t, to: OPT_LINES[g.k].to, general: true }); }
    });
    return out;
  }

  function lines(s) { return String(s || '').split(/\n+/).map(clean).filter(Boolean); }
  function period(s) { return /[.!?]$/.test(s) ? s : s + '.'; }

  /* Build the document for one job. t = tailoring object, priv = private details (or null), cf = checklist answers. */
  function compose(t, priv, cf, opts) {
    priv = priv || {}; cf = cf || {}; opts = opts || {};
    var P = PLACEHOLDER, pj = priv.jobs || {};
    var job = function (k) {
      var a = pj[k] || {}, b = P.jobs[k];
      return { title: a.title || b.title, employer: a.employer || b.employer, location: a.employer ? (a.location || '') : b.location, dates: (a.start || b.start) + ' – ' + (a.end || b.end) };
    };
    var has = !!(priv.name && priv.phone && priv.email && pj.rep && pj.rep.employer);
    var withOpt = function (base, to) {
      var out = base.map(function (b) { return { t: clean(b.t), s: b.s || [] }; });
      var add = optList(t).filter(function (o) { return o.to === to && cf[o.k] === true; }).map(function (o) { return { t: clean(o.t), s: [], k: o.k }; });
      out.splice.apply(out, [Math.min(2, out.length), 0].concat(add));
      lines(cf[to === 'rep' ? 'extraRep' : 'extraAsst']).forEach(function (x) { out.push({ t: period(x), s: [], k: 'own' }); });
      return out;
    };
    var skills = (t.skills || []).map(clean);
    optList(t).forEach(function (o) { if (o.to === 'skills' && cf[o.k] === true) skills.push(clean(o.t)); });
    if (cf.tenkey === true && !skills.some(function (s) { return /10[- ]?key|ten[- ]?key/i.test(s); })) skills.push('10-key by touch');
    if (cf.license === true && (t.gaps || []).some(function (g) { return g.k === 'license'; })) skills.push('Valid driver\u2019s license');
    if (clean(cf.erp)) skills.push('Systems: ' + clean(cf.erp));
    if (clean(cf.excel)) skills.push('Excel: ' + clean(cf.excel));
    if (clean(cf.office_more)) skills.push(clean(cf.office_more));
    if (clean(cf.typing)) skills.push('Typing: ' + clean(cf.typing).replace(/\s*wpm$/i, '') + ' WPM');
    String(cf.extraSkills || '').split(',').map(clean).filter(Boolean).forEach(function (s) { skills.push(s); });

    var rep = job('rep'), asst = job('asst');
    var exp = [
      { title: rep.title, employer: rep.employer, location: rep.location, dates: rep.dates, bullets: withOpt(t.rep || [], 'rep') },
      { title: asst.title, employer: asst.employer, location: asst.location, dates: asst.dates, bullets: withOpt(t.asst || [], 'asst') }
    ];
    (priv.earlier || []).forEach(function (e) {
      if (!e || !clean(e.title)) return;
      exp.push({ title: clean(e.title), employer: clean(e.employer), location: clean(e.location), dates: clean(e.start) + (clean(e.end) ? ' – ' + clean(e.end) : ''), bullets: lines(Array.isArray(e.bullets) ? e.bullets.join('\n') : e.bullets).map(function (x) { return { t: period(x), s: [], k: 'own' }; }) });
    });
    var edu = (priv.education && priv.education.length ? priv.education : P.education).map(function (e) {
      return { school: clean(e.school), location: clean(e.location), dates: clean(e.dates), detail: clean(e.detail) };
    });
    if (clean(cf.program) && edu.length) edu[0].detail = clean(cf.program);
    // The résumé lists four completed years of high school and the diploma is confirmed, so it is always printed.
    edu.forEach(function (e) {
      if (!e.detail && /high school/i.test(e.school) && !/college/i.test(e.school)) e.detail = 'High School Diploma';
    });
    var summary = clean(t.sum) + (opts.noAim || !t.aim ? '' : ' ' + clean(t.aim));
    return {
      name: clean(priv.name) || P.name,
      contact: [clean(priv.phone) || P.phone, clean(priv.email) || P.email, clean(priv.city) || P.city].concat(clean(priv.linkedin) ? [clean(priv.linkedin)] : []),
      head: clean(t.head), summary: summary, skills: skills, experience: exp, education: edu,
      placeholder: !has, job: { title: clean(t.title), company: clean(t.company) }
    };
  }

  /* ---------- layout ---------- */
  var PAGE = { w: 612, h: 792, l: 50, r: 50, t: 40, b: 38 };

  function wrap(s, f, z, maxW) {
    var words = s.split(' '), out = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i], test = cur ? cur + ' ' + w : w;
      if (width(test, f, z) <= maxW || !cur) cur = test;
      else { out.push(cur); cur = w; }
    }
    if (cur) out.push(cur);
    return out;
  }

  function layoutAt(doc, z, lf) {
    var left = PAGE.l, right = PAGE.w - PAGE.r, maxW = right - left, bottom = PAGE.h - PAGE.b;
    var pages = [{ ops: [] }], page = pages[0], y = PAGE.t, lh = z * lf, gap = z * 0.42;
    function need(h) { if (y + h > bottom) { page = { ops: [] }; pages.push(page); y = PAGE.t; } }
    function put(s, x, f, size, c, extra) { var o = { t: 'text', s: s, x: x, y: y, f: f, z: size, w: width(s, f, size), c: c || 0 }; if (extra) for (var k in extra) o[k] = extra[k]; page.ops.push(o); return o; }
    function centered(s, f, size, c) { put(s, left + (maxW - width(s, f, size)) / 2, f, size, c); }
    function para(s, f, size, x, w, c) { wrap(s, f, size, w).forEach(function (ln) { need(lh); y += lh; put(ln, x, f, size, c); }); }
    function heading(s) {
      need(lh * 3.2); y += gap * 2.1 + z * 1.02;
      put(s.toUpperCase(), left, 'b', z * 1.02, 0, { cs: 0.5 });
      page.ops.push({ t: 'line', x1: left, y1: y + z * 0.36, x2: right, y2: y + z * 0.36, lw: 0.6, c: 0.35 });
      y += z * 0.42;
    }
    function row(parts, rightText) {
      var rw = rightText ? width(rightText, 'r', z) : 0, x = left, lw = 0;
      parts.forEach(function (p) { lw += width(p.s, p.f, p.z || z); });
      need(lh); y += lh;
      if (rightText && lw + rw + 10 > maxW) {
        // too long for one line: name on this line, dates on the next
        parts.forEach(function (p) { put(p.s, x, p.f, p.z || z); x += width(p.s, p.f, p.z || z); });
        need(lh); y += lh; put(rightText, left, 'r', z, 0.2);
        return;
      }
      parts.forEach(function (p) { put(p.s, x, p.f, p.z || z); x += width(p.s, p.f, p.z || z); });
      if (rightText) put(rightText, right - rw, 'r', z, 0.2);
    }

    // header
    y += 21; centered(doc.name, 'b', 21);
    if (doc.head) { y += z * 1.5; centered(doc.head, 'r', z * 1.08, 0.15); }
    y += z * 1.45; centered(doc.contact.join('   |   '), 'r', z, 0.15);
    y += z * 0.3;

    if (doc.summary) { heading('Summary'); para(doc.summary, 'r', z, left, maxW); }

    if (doc.skills && doc.skills.length) {
      heading('Skills');
      // inline list; an item never breaks across lines
      var sep = '   •   ', cur = '', rows = [];
      doc.skills.forEach(function (s) {
        var test = cur ? cur + sep + s : s;
        if (width(test, 'r', z) <= maxW || !cur) cur = test; else { rows.push(cur); cur = s; }
      });
      if (cur) rows.push(cur);
      rows.forEach(function (r) { need(lh); y += lh; put(r, left, 'r', z); });
    }

    heading('Experience');
    doc.experience.forEach(function (e, i) {
      if (i) y += gap * 1.5;
      need(lh * 3);
      row([{ s: e.title, f: 'b', z: z * 1.04 }], e.dates);
      var sub = [e.employer, e.location].filter(Boolean).join(', ');
      if (sub) { need(lh); y += lh * 0.98; put(sub, left, 'i', z, 0.1); }
      y += gap * 0.35;
      e.bullets.forEach(function (b) {
        var ls = wrap(b.t, 'r', z, maxW - 13);
        need(lh * Math.min(ls.length, 2));
        ls.forEach(function (ln, j) { need(lh); y += lh; if (!j) put('•', left + 2, 'r', z); put(ln, left + 13, 'r', z); });
        y += gap * 0.22;
      });
    });

    heading('Education');
    doc.education.forEach(function (e, i) {
      if (i) y += gap * 0.8;
      var parts = [{ s: e.school, f: 'b' }];
      if (e.location) parts.push({ s: ', ' + e.location, f: 'r' });
      row(parts, e.dates);
      if (e.detail) { need(lh); y += lh * 0.98; put(e.detail, left, 'r', z, 0.1); }
    });
    return { pages: pages, end: y, size: z, lead: lf };
  }

  /* Largest type that keeps the résumé to one page; two pages only if nothing fits. */
  function layout(doc) {
    var sizes = [10.6, 10.2, 9.8, 9.4, 9.0, 8.7], leads = [1.36, 1.3, 1.24, 1.19];
    for (var i = 0; i < sizes.length; i++) for (var j = 0; j < leads.length; j++) {
      var L = layoutAt(doc, sizes[i], leads[j]);
      if (L.pages.length === 1) return L;
    }
    return layoutAt(doc, 9.6, 1.26);
  }

  /* ---------- PDF ---------- */
  function pdfStr(s) {
    var out = '(';
    for (var i = 0; i < s.length; i++) {
      var c = code(s[i]);
      if (c === 40 || c === 41 || c === 92) out += '\\' + String.fromCharCode(c);
      else if (c < 127) out += String.fromCharCode(c);
      else out += '\\' + ('000' + c.toString(8)).slice(-3);
    }
    return out + ')';
  }
  function n(x) { return (Math.round(x * 100) / 100).toString(); }

  function toPDF(L, meta) {
    meta = meta || {};
    var objs = [], F = { r: 'F1', b: 'F2', i: 'F3' };
    function add(body) { objs.push(body); return objs.length; }
    var catalog = add(''), pagesObj = add('');
    var f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    var f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    var f3 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>');
    var kids = [];
    L.pages.forEach(function (pg) {
      var s = '', lastFont = '', lastC = null;
      pg.ops.forEach(function (o) {
        if (o.t === 'line') {
          s += n(o.c) + ' G ' + n(o.lw) + ' w ' + n(o.x1) + ' ' + n(PAGE.h - o.y1) + ' m ' + n(o.x2) + ' ' + n(PAGE.h - o.y2) + ' l S\n';
        } else {
          s += 'BT ';
          if (o.c !== lastC) { s += n(o.c) + ' g '; lastC = o.c; }
          var fk = F[o.f] + ' ' + n(o.z); s += '/' + fk + ' Tf ';
          s += n(o.x) + ' ' + n(PAGE.h - o.y) + ' Td ' + pdfStr(o.s) + ' Tj ET\n';
        }
      });
      var content = add('<< /Length ' + s.length + ' >>\nstream\n' + s + 'endstream');
      kids.push(add('<< /Type /Page /Parent ' + pagesObj + ' 0 R /MediaBox [0 0 ' + PAGE.w + ' ' + PAGE.h + '] /Resources << /Font << /F1 ' + f1 + ' 0 R /F2 ' + f2 + ' 0 R /F3 ' + f3 + ' 0 R >> >> /Contents ' + content + ' 0 R >>'));
    });
    objs[catalog - 1] = '<< /Type /Catalog /Pages ' + pagesObj + ' 0 R /Lang (en-US) >>';
    objs[pagesObj - 1] = '<< /Type /Pages /Kids [' + kids.map(function (k) { return k + ' 0 R'; }).join(' ') + '] /Count ' + kids.length + ' >>';
    var info = add('<< /Title ' + pdfStr(meta.title || 'Resume') + ' /Author ' + pdfStr(meta.author || '') + ' /Subject ' + pdfStr(meta.subject || '') + ' /Creator ' + pdfStr('Career search resume builder') + ' >>');
    var out = '%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n', offs = [];
    objs.forEach(function (b, i) { offs.push(out.length); out += (i + 1) + ' 0 obj\n' + b + '\nendobj\n'; });
    var xref = out.length;
    out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
    offs.forEach(function (o) { out += ('0000000000' + o).slice(-10) + ' 00000 n \n'; });
    out += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root ' + catalog + ' 0 R /Info ' + info + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    var bytes = new Uint8Array(out.length);
    for (var i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return bytes;
  }

  /* ---------- canvas preview: same positions as the PDF ---------- */
  function draw(canvas, pg, cssWidth, hl) {
    var dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
    var sc = cssWidth / PAGE.w;
    canvas.width = Math.round(PAGE.w * sc * dpr); canvas.height = Math.round(PAGE.h * sc * dpr);
    canvas.style.width = cssWidth + 'px'; canvas.style.height = Math.round(PAGE.h * sc) + 'px';
    var ctx = canvas.getContext('2d');
    ctx.setTransform(sc * dpr, 0, 0, sc * dpr, 0, 0);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PAGE.w, PAGE.h);
    ctx.textBaseline = 'alphabetic';
    pg.ops.forEach(function (o) {
      var g = Math.round(o.c * 255), col = 'rgb(' + g + ',' + g + ',' + g + ')';
      if (o.t === 'line') { ctx.strokeStyle = col; ctx.lineWidth = o.lw; ctx.beginPath(); ctx.moveTo(o.x1, o.y1); ctx.lineTo(o.x2, o.y2); ctx.stroke(); return; }
      if (hl && hl.length) {
        var low = o.s.toLowerCase();
        hl.forEach(function (k) {
          var from = 0, at;
          while (k && (at = low.indexOf(k, from)) !== -1) {
            var x0 = o.x + width(o.s.slice(0, at), o.f, o.z), w0 = width(o.s.slice(at, at + k.length), o.f, o.z);
            ctx.fillStyle = 'rgba(255, 214, 92, .55)'; ctx.fillRect(x0 - 1, o.y - o.z * 0.82, w0 + 2, o.z * 1.1);
            from = at + k.length;
          }
        });
      }
      ctx.font = (o.f === 'i' ? 'italic ' : '') + (o.f === 'b' ? 'bold ' : '') + o.z + 'px Helvetica, Arial, "Liberation Sans", sans-serif';
      ctx.fillStyle = col;
      var m = ctx.measureText(o.s).width || 1;
      ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.w / m, 1); ctx.fillText(o.s, 0, 0); ctx.restore();
    });
  }

  /* ---------- plain text, for application forms that want it pasted ---------- */
  function toText(doc) {
    var o = [doc.name, doc.contact.join(' | ')];
    if (doc.head) o.push(doc.head);
    o.push('', 'SUMMARY', doc.summary, '', 'SKILLS', doc.skills.join(' | '), '', 'EXPERIENCE');
    doc.experience.forEach(function (e) {
      o.push(e.title + ' | ' + [e.employer, e.location].filter(Boolean).join(', ') + ' | ' + e.dates);
      e.bullets.forEach(function (b) { o.push('- ' + b.t); });
      o.push('');
    });
    o.push('EDUCATION');
    doc.education.forEach(function (e) { o.push([e.school + (e.location ? ', ' + e.location : ''), e.detail, e.dates].filter(Boolean).join(' | ')); });
    return o.join('\n');
  }

  /* The name an employer sees on the upload: Name-Resume-Employer-Job-Title.pdf, each part short and whole. */
  var HANGING = /^(and|of|the|for|at|in|on|to|with|a|an|or|[A-Za-z])$/i;
  function fileName(doc) {
    // "U.S." becomes US and "Children\u2019s" Childrens, so neither breaks into loose letters
    var slug = function (s) { return clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\b([A-Za-z])\./g, '$1').replace(/['\u2019]/g, '').replace(/&/g, ' and ').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); };
    var words = function (s) { return slug(s).split('-').filter(Boolean); };
    // at most n words; a cut never leaves "and", "of" or a lone letter at the end
    var cap = function (w, n) {
      if (w.length <= n) return w;
      w = w.slice(0, n);
      while (w.length > 1 && HANGING.test(w[w.length - 1])) w.pop();
      return w;
    };
    var job = doc.job || {}, co = clean(job.company), title = clean(job.title);
    // The employer as people name it: a card's note after it ("(packaging manufacturer)", "\u00b7 client undisclosed"),
    // a leading "The" and "Inc." or "LLC" come off, and a job board's stand-in for a hidden employer is left out.
    var initials = /\(([A-Z][A-Z0-9&]{1,7})\)/.exec(co);
    co = co.split(/ \(| \u00b7 | \/ | - | \u2013 | \u2014 /)[0];
    for (var k = 0; k < 2; k++) co = co.replace(/^the\s+/i, '').replace(/,?\s+(&\s+)?(inc|llc|llp|pllc|ltd|corp|co|lp|plc|n\.\s?a|p\.\s?c|pc|s\.\s?c)\.?$/i, '');
    if (/confidential|undisclosed|not shown|^law firm of\b/i.test(co)) co = '';
    var cw = words(co);
    if (cw.length > 4 && initials) cw = [initials[1]];  // SASED rather than "School Association for Special"
    cw = cap(cw, 4);
    // "Lennar Title" + "Title Escrow Officer": the job title's first word is not said twice at the join.
    var first = title.split(' ')[0], fw = words(first);
    if (cw.length && fw.length === 1 && title.indexOf(' ') > 0 && fw[0].toLowerCase() === cw[cw.length - 1].toLowerCase()) title = title.slice(first.length + 1);
    // A long title stops at its first break (" \u2013 Bilingual", ", Full Time", " (Req 421504)", " or ") if two words are left.
    var tw = words(title);
    if (tw.length > 6) {
      var parts = title.split(/ \(| \u00b7 | \/ | - | \u2013 | \u2014 |, | or /);
      for (var i = 1; i < parts.length; i++) { var pw = words(parts.slice(0, i).join(' ')); if (pw.length >= 2) { tw = pw; break; } }
    }
    tw = cap(tw, 6);
    return [slug(doc.name), 'Resume'].concat(cw, tw).filter(Boolean).join('-') + '.pdf';
  }

  /* ---------- tailoring for a listing that has no hand-written version ----------
     Picks the closest family template, then reports which of the listing's terms the résumé supports and
     which it does not. It never adds a claim: the wording comes from the family template, which is true to
     the source résumé. */
  var SUPPORTED = [
    ['B2B or commercial accounts', /\bB2B\b|business[- ]to[- ]business|commercial (accounts?|customers?)|wholesale|dealers?|distributors?/i],
    ['Credit accounts, credit limits and terms', /\bcredit\b/i],
    ['Accounts receivable (credit side)', /accounts? receivable|\bA\/?R\b/],
    ['Credit holds and order release', /credit holds?|order[- ]release|releas\w+ (of )?orders|held orders/i],
    ['Account reconciliation', /reconcil/i],
    ['Researching and resolving discrepancies', /discrepanc|research|investigat|resolv/i],
    ['Customer inquiries and account service', /inquir|customer service|customer[- ]facing|customer (questions|issues|concerns)|client/i],
    ['Clear communication with customers', /communicat|correspond|e-?mail/i],
    ['Accurate records, data entry and documentation', /document|record[- ]?keeping|accurate|accuracy|data entry|attention to detail|detail[- ]oriented/i],
    ['Following policies and procedures', /polic(y|ies)|procedures?|compliance|guidelines/i],
    ['Payment terms', /payment terms|net terms|net 30/i],
    ['Managing a portfolio of accounts', /portfolio|assigned accounts|key accounts|high[- ]value/i],
    ['Working with internal teams', /\bteams?\b|collaborat|cross[- ]functional|internal (teams|departments|partners)/i],
    ['Confidential account information', /confidential|sensitive|discretion/i],
    ['Time-sensitive work', /deadline|time[- ]sensitive|fast[- ]paced|timely|prioriti/i],
    ['Microsoft Excel, Word and Outlook', /excel|\bword\b|outlook|microsoft office|ms office/i],
    ['Bilingual: English and Spanish', /bilingual|spanish/i],
    ['High school diploma', /high school|\bGED\b/i],
    /* confirmed December 7, 2026 */
    ['Collections on past-due accounts', /collect(ions?|or|ing)|past[- ]due|delinquen|overdue/i],
    ['Posting customer payments (cash application)', /cash application|payment posting|post(ing)? payments|apply(ing)? (cash|payments)/i],
    ['Deductions, disputes and short payments', /deduction|dispute|short[- ]pay/i],
    ['Customer phone calls', /\bphone\b|\bcalls?\b|call center|telephone/i]
  ];
  var UNSUPPORTED = [
    ['Aging reports', /\baging\b/i, 'aging', 'Not on the résumé. Tick it if an aging report was part of the day.'],
    ['Lockbox, ACH, wire or card payment processing', /lockbox|\bACH\b|\bwires?\b|card payments|process(ing)? payments/i, null, 'Not on the résumé. Posting customer payments to invoices is the closest true work; say so and apply.'],
    ['Billing or invoicing', /\bbilling\b|invoicing|customer invoices|invoice customers/i, 'invoices', 'Not on the résumé. Tick it if invoice copies or billing questions were handled.'],
    ['Chargebacks or credit memos', /chargeback|credit memo/i, null, 'Not on the résumé. Researching deductions, short payments and billing disputes is the closest true work.'],
    ['Credit applications, credit reports or references', /credit application|credit report|trade reference|D&B|dun\s*&\s*bradstreet|financial statements?/i, 'creditapps', 'Not on the résumé, which covers existing accounts.'],
    ['Fraud review', /fraud/i, 'fraud', 'Not on the résumé. Credit-hold and order-release reviews are the nearest true point.'],
    ['Cash handling', /cash handling|cash drawer|\bteller\b|balance (a|the|your) drawer/i, 'cash', 'Not on the résumé. Add an earlier job if one involved cash.'],
    ['10-key', /10[- ]key|ten[- ]key/i, 'tenkey', 'Not on the résumé.'],
    ['Typing speed', /\bwpm\b|words (a|per) minute|typing|keyboarding/i, 'typing', 'Take a free online typing test and add the real number.'],
    ['A named system (ERP, accounting or CRM software)', /\bERP\b|\bSAP\b|oracle|netsuite|dynamics|quickbooks|AS\/?400|jd edwards|epicor|\bsage\b|workday|salesforce|\bCRM\b|accounting software/i, 'erp', 'He has worked in a company credit system. Name it if the form asks, and say so if it is the system listed; systems are learned on the job.'],
    ['Excel lookups, pivot tables or formulas', /pivot|v-?lookup|x-?lookup|formulas?|advanced excel|intermediate excel/i, 'excel', 'The résumé lists Excel without detail. Name only functions actually used.'],
    ['Other office software', /powerpoint|\bteams\b|google (workspace|sheets|docs)|sharepoint|\baccess\b/i, 'office_more', 'Not on the résumé. Add it if used.'],
    ['Accounts payable or vendor invoices', /accounts? payable|\bA\/?P\b|vendor|three[- ]way|3[- ]way/, null, 'A different function from the résumé. Offer account reconciliation and discrepancy research as the transferable part.'],
    ['Payroll', /payroll/i, null, 'Not on the résumé.'],
    ['General ledger, journal entries or month-end close', /general ledger|\bGL\b|journal entr|month[- ]end/, null, 'Not on the résumé.'],
    ['Sales, quotas or referrals', /\bsales\b|quota|upsell|referrals?/i, null, 'Not on the résumé. The customer contact was account service, not selling.'],
    ['A college degree', /associate(’|')?s? degree|bachelor|\bdegree\b/i, null, 'No degree yet. Lead with the 2+ years of credit and receivables work: they count wherever the listing says "or equivalent experience". Otherwise apply anyway, and answer any education question truthfully.'],
    ['Written Spanish or translation', /written spanish|read and write spanish|translat|interpret/i, 'spanish_written', 'The résumé lists bilingual English and Spanish. Tick it if written Spanish is solid.'],
    ['A driver’s license', /driver(’|')?s license|valid license/i, 'license', 'Say so on the application if you have one.']
  ];
  var FAMILY_RULES = [
    ['credit', /\bcredit\b|collect|receivable|\bA\/?R\b|aging|order[- ]to[- ]cash|cash application/i, 3],
    ['service', /customer (service|care|support|experience)|order (entry|management)|call center|contact center|account manager/i, 2],
    ['accounting', /accounts? payable|\bA\/?P\b|accounting (clerk|assistant|specialist)|bookkeep|general ledger|billing|payroll|purchas/i, 2],
    ['banking', /\bteller\b|banker|branch|deposit|\bloan|lending|credit union/i, 2],
    ['fraud', /fraud|risk|investigat|claims|alerts|trust (and|&) safety/i, 2],
    ['office', /office (associate|assistant|coordinator|clerk)|clerical|secretary|administrative|records|registrar|front (desk|office)/i, 2]
  ];

  var VOCAB = [/\bB2B\b/i, /accounts receivable/i, /credit holds?/i, /credit limits?/i, /credit polic(y|ies)/i, /order[- ]releases?/i, /\bcredit\b/i, /reconcil\w+/i, /discrepanc\w+/i, /inquir\w+/i, /payment terms/i, /documentation/i, /policies and procedures/i, /\bExcel\b/i, /\bOutlook\b/i, /\bWord\b/, /bilingual/i, /spanish/i, /portfolio/i, /customer accounts?/i, /balances/i, /payments?/i, /account status/i, /customer service/i, /accurate|accuracy/i, /records?/i, /data entry/i, /detail[- ]oriented/i, /confidential/i, /time[- ]sensitive/i, /statements?/i, /transactions?/i,
    /collections?/i, /past[- ]due/i, /cash application/i, /deductions?/i, /disputes?/i, /short[- ]pay(s|ments)?/i, /\bphone\b/i];

  function generic(listing, title, company, families) {
    var text = clean(title) + ' ' + clean(listing), best = 'credit', bestScore = -1;
    FAMILY_RULES.forEach(function (r) {
      var m = text.match(new RegExp(r[1].source, 'gi')), tm = clean(title).match(r[1]);
      var sc = (m ? m.length : 0) + (tm ? 6 : 0);
      if (sc > bestScore) { bestScore = sc; best = r[0]; }
    });
    var base = (families && (families[best] || families.credit)) || {};
    var t = JSON.parse(JSON.stringify(base));
    t.id = 'custom'; t.title = clean(title); t.company = clean(company); t.family = best;
    var role = clean(title) || 'this', at = clean(company) ? ' at ' + clean(company) : '';
    t.aim = 'Seeking to bring that experience to the ' + role + ' role' + at + '.';
    t.met = SUPPORTED.filter(function (s) { return s[1].test(text); }).map(function (s) { return s[0]; });
    t.gaps = UNSUPPORTED.filter(function (u) { return u[1].test(text); }).map(function (u) { var g = { g: u[0], how: u[3] }; if (u[2]) g.k = u[2]; return g; });
    /* "Degree or equivalent experience": the 2+ years meet it, so it is not a gap. */
    if (/or (an? )?equivalent|equivalent (work |combination|experience)/i.test(text) && t.gaps.some(function (g) { return g.g === 'A college degree'; })) {
      t.gaps = t.gaps.filter(function (g) { return g.g !== 'A college degree'; });
      t.met.push('Degree or equivalent experience (the 2+ years count)');
    }
    var yrs = text.match(/(\d+)\s*(\+|or more|to \d+|-\s*\d+|–\s*\d+)?\s*years?/i);
    if (yrs && parseInt(yrs[1], 10) > 2) t.gaps.unshift({ g: 'Asks for ' + yrs[0].replace(/\s+/g, ' '), how: 'The résumé shows about two and a half years. Apply anyway, answer any years question truthfully, and let the promotion and the high-value portfolio carry it.' });
    var stop = /^(with|and|the|for|that|this|from|will|have|must|able|your|their|other|such|into|are|our|you|all|any|not|per|but|who|may|can|job|role|work|team|including|required|preferred|experience|years?|ability|skills?|strong|excellent|good)$/;
    var stem = function (w) { return w.replace(/(ies|ing|ed|es|s)$/, ''); };
    var bag = {};
    text.toLowerCase().split(/[^a-z0-9\u00e0-\u00ff]+/).forEach(function (w) { if (w.length > 3 && !stop.test(w)) bag[stem(w)] = 1; });
    var score = function (s) { var n = 0, seen = {}; s.toLowerCase().split(/[^a-z0-9\u00e0-\u00ff]+/).forEach(function (w) { var k = stem(w); if (w.length > 3 && bag[k] && !seen[k]) { seen[k] = 1; n++; } }); return n; };
    var order = function (list, text) { return list.map(function (b, i) { return { b: b, i: i, n: score(text(b)) }; }).sort(function (x, y) { return y.n - x.n || x.i - y.i; }).map(function (x) { return x.b; }); };
    if (t.rep) {
      t.rep = order(t.rep, function (b) { return b.t; });
      var at = -1; t.rep.forEach(function (b, i) { if ((b.s || []).indexOf('R1') !== -1) at = i; });
      if (at > 2) t.rep.splice(2, 0, t.rep.splice(at, 1)[0]);
    }
    if (t.asst) t.asst = order(t.asst, function (b) { return b.t; });
    if (t.skills) t.skills = order(t.skills, function (s) { return s; });
    t.opt = [];
    var body = [t.sum].concat(t.skills || [], (t.rep || []).map(function (b) { return b.t; }), (t.asst || []).map(function (b) { return b.t; })).join(' \n ');
    var seenKw = {};
    t.kw = [];
    VOCAB.forEach(function (re) {
      var inListing = text.match(re), inResume = body.match(re);
      if (inListing && inResume && !seenKw[inResume[0].toLowerCase()]) { seenKw[inResume[0].toLowerCase()] = 1; t.kw.push(inResume[0]); }
    });
    t.screen = []; t.generic = true;
    return t;
  }

  /* ---------- answers to the unlock questions ----------
     The page carries an encrypted copy of the personal details (assets/details-lock.js, written by
     tools/lock-details.mjs). Its key comes from the answers to a few questions, put into one form first, so the
     page and the tool must agree on that form: capitals, spaces, accents and punctuation do not count, and a date
     may be written any common way as long as it has the year. */
  var MONTH = { jan: 1, ene: 1, feb: 2, mar: 3, apr: 4, abr: 4, may: 5, jun: 6, jul: 7, aug: 8, ago: 8, sep: 9, set: 9, oct: 10, nov: 11, dec: 12, dic: 12 };
  function bare(s) { return String(s == null ? '' : s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function plainAnswer(s) { return bare(s).replace(/[^a-z0-9]+/g, ''); }
  function fullYear(digits) { var y = +digits; return digits.length > 2 ? y : y + (y < 50 ? 2000 : 1900); }
  /* "March 15, 1999", "mar 15th 1999", "15 de marzo de 1999", "3/15/1999", "3-15-99", "1999-03-15" and
     "03151999" all read as 1999-03-15. Numbers alone are month first, unless the first one cannot be a month. */
  function readDate(s) {
    s = bare(s);
    var nums = s.match(/\d+/g) || [], named = (s.match(/[a-z]+/g) || []).map(function (w) { return MONTH[w.slice(0, 3)]; }).filter(Boolean);
    var y, m, d, t;
    if (named.length) {
      if (named.length !== 1 || nums.length !== 2) return '';
      m = named[0];
      if (nums[0].length === 4) { y = +nums[0]; d = +nums[1]; } else { d = +nums[0]; y = fullYear(nums[1]); }
    } else if (nums.length === 1 && nums[0].length === 8) {
      t = nums[0];
      if (/^(19|20)/.test(t) && +t.slice(4, 6) >= 1 && +t.slice(4, 6) <= 12) { y = +t.slice(0, 4); m = +t.slice(4, 6); d = +t.slice(6); }
      else { m = +t.slice(0, 2); d = +t.slice(2, 4); y = +t.slice(4); }
    } else if (nums.length === 3) {
      if (nums[0].length === 4) { y = +nums[0]; m = +nums[1]; d = +nums[2]; }
      else { m = +nums[0]; d = +nums[1]; y = fullYear(nums[2]); if (m > 12 && d <= 12) { t = m; m = d; d = t; } }
    } else return '';
    var dt = new Date(Date.UTC(y, m - 1, d));
    if (!(y >= 1900 && y <= 2100) || dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return '';
    return y + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d;
  }
  /* The text the key is made from, or the positions of answers that are empty or not readable as a date. */
  function answerKey(questions, answers) {
    var out = ['rz-lock-1'], bad = [];
    questions.forEach(function (q, i) {
      var v = q.type === 'date' ? readDate(answers[i]) : plainAnswer(answers[i]);
      if (!v) bad.push(i);
      out.push(v);
    });
    return bad.length ? { bad: bad } : { text: out.join('\n') };
  }

  return { compose: compose, layout: layout, toPDF: toPDF, draw: draw, toText: toText, fileName: fileName, generic: generic, optList: optList, width: width, SOURCE: SOURCE, ORIGINAL: ORIGINAL, CONFIRM: CONFIRM, OPT_LINES: OPT_LINES, PLACEHOLDER: PLACEHOLDER, PAGE: PAGE,
    readDate: readDate, answerKey: answerKey };
});
