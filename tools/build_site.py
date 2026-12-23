#!/usr/bin/env python3
"""Rebuilds the generated parts of index.html. Safe to run again at any time.

It reads
  tools/site-layout.json            which card sits in which list and tier, in order
  tools/site-parts/*.html, *.css    the Profile & résumé tab, the Search guide tab and the résumé-tool styles
  tools/site-parts/new-cards.json   job cards added after the résumé was read (optional)
  research/tailored-resumes.json    résumé wording tailored to each job (no personal details)
  research/commutes.json            miles from Tinley Park and the usual morning drive, one entry per place (optional)
  research/posted-dates.json        when each open card's posting went up, for the New badge and the days-open note (optional)
and writes
  index.html                        cards moved, re-ranked and re-labelled, tabs and counts updated
  assets/tailored-data.js           the tailoring text the page loads when a résumé is opened
The page also loads assets/details-lock.js, the encrypted personal details, which tools/lock-details.mjs writes.

Card ids never change, so statuses and notes saved in a browser stay attached to their cards.
"""
import hashlib, html, json, re, sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PARTS = ROOT / 'tools' / 'site-parts'
REPO = 'https://github.com/SamuelDovgin/chicagoland-accounting-finance-jobs/blob/main/'
JOB_PANELS = ['strong', 'stretch', 'bridge', 'near']

LEVELS = {
    'direct': ('Direct', 'the same line of work', 4),
    'close': ('Close', 'heavy day-to-day overlap', 3),
    'adjacent': ('Adjacent', 'the same skills in a different function', 2),
    'reach': ('Reach', 'a level up or a new field', 1),
}
CATS = {
    'Manufacturing': 'f-ind t-mfg', 'Large company': 'f-typ t-large', 'Distribution': 'f-ind t-dist', 'Healthcare': 'f-hea t-health',
    'Government': 'f-pub t-gov', 'Food & beverage': 'f-ind t-food', 'Banking': 'f-fin t-bank', 'Construction': 'f-ind t-cons',
    'Insurance': 'f-fin t-ins', 'Logistics': 'f-ind t-logi', 'Automotive': 'f-ind t-auto', 'Technology': 'f-ind t-tech',
    'Retail': 'f-ind t-retail', 'Family-owned': 'f-typ t-family', 'Restaurant supply': 'f-ind t-rest', 'Financial services': 'f-fin t-finsvc',
    'Credit union': 'f-fin t-cu', 'Small business': 'f-typ t-small', 'Fire & security': 'f-ind t-fire', 'Publishing': 'f-ind t-pub',
    'Home services': 'f-ind t-home', 'Transit': 'f-pub t-transit', 'Waste & recycling': 'f-ind t-waste', 'Nonprofit': 'f-com t-nonprofit',
    'Employee-owned': 'f-typ t-empown', 'Aviation': 'f-ind t-avia', 'Staffing agency': 'f-typ t-staff', 'Apparel': 'f-ind t-apparel',
    'Utilities': 'f-ind t-util', 'Union': 'f-com t-union', 'Law firm': 'f-fin t-law', 'Accounting firm': 'f-fin t-acct',
    'Hospitality': 'f-ind t-hotel', 'Religious': 'f-com t-relig',
}
AVAIL = {'open': 'Open on employer site', 'board': 'Listed on job board', 'verify': 'Verify availability', 'closed': 'Closed', 'missing': 'Posting unavailable'}
SCHOOL_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 2 .5 5.5 8 9l7.5-3.5L8 2ZM3.5 7.6v2.9c0 1.5 2 2.7 4.5 2.7s4.5-1.2 4.5-2.7V7.6L8 9.7 3.5 7.6ZM13.9 6.2h.8v4.3h-.8ZM13.6 10.3h1.4v1.9h-1.4Z"/></svg>'
SCHOOL_TITLE = {'School district': 'This employer is a school district', 'College': 'This employer is a community college', 'University': 'This employer is a university'}
DOC_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M3 1h7l3 3v11H3ZM9.6 2v2.4H12ZM5 7h6v1.2H5ZM5 9.4h6v1.2H5ZM5 11.8h4v1.2H5Z"/></svg>'
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
STATUS = '<option value="new">Not reviewed</option><option value="saved">Shortlisted</option><option value="applied">Applied / checked</option><option value="interview">Interview / follow-up</option><option value="skip">Not a fit</option>'


def esc(s):
    return html.escape(str(s), quote=False)


def attr(s):
    return html.escape(str(s), quote=True).replace('&#x27;', "'")


def curly(s):
    """Typographic apostrophes and quotes for text shown on the page."""
    s = re.sub(r"(?<=\w)'(?=\w)", '\u2019', str(s))
    s = re.sub(r"(?<=s)'(?=\s|$|[.,;:)])", '\u2019', s)
    s = re.sub(r'"([^"]*)"', '\u201c\\1\u201d', s)
    s = re.sub(r"(^|[\s(])'([^']*)'(?=$|[\s.,;:)])", '\\1\u2018\\2\u2019', s)
    return s


def long_date(iso):
    y, m, d = (int(x) for x in iso.split('-'))
    return f'{MONTHS[m - 1]} {d}, {y}'


def plural(n, word):
    return f'{n} {word}' + ('' if n == 1 else 's')


def ol(items, tag='ol'):
    return f'<{tag} class="app-list">' + ''.join(f'<li>{esc(curly(i))}</li>' for i in items) + f'</{tag}>'


# ---------- application section (same layout as the December 5 audit) ----------
def app_section(cid, a, fallback_url):
    a = a or {}
    depth = a.get('depth') or 'not walked'
    flags = []
    if depth in ('unavailable',):
        flags.append('<span class="app-flag depth-unavailable">No live application</span>')
    elif depth in ('not walked', 'none', ''):
        flags.append('<span class="app-flag muted">Application not walked through yet</span>')
    else:
        rf = a.get('resume_flag')
        flags.append({'required': '<span class="app-flag need">Résumé required</span>', 'optional': '<span class="app-flag ok">Résumé optional</span>',
                      'not asked': '<span class="app-flag ok">No résumé asked</span>'}.get(rf, '<span class="app-flag muted">Résumé step not seen</span>'))
        af = a.get('account_flag')
        flags.append({'none': '<span class="app-flag ok">No account needed</span>', 'email or code first': '<span class="app-flag need">Email or code first</span>',
                      'account or sign-in': '<span class="app-flag need">Account or sign-in needed</span>'}.get(af, ''))
        q = a.get('questions') or []
        if q:
            flags.append(f'<span class="app-flag plain">{plural(len(q), "question")}</span>')
        elif depth == 'full':
            flags.append('<span class="app-flag ok">No screening questions</span>')
        else:
            flags.append('<span class="app-flag muted">Questions not visible yet</span>')
        flags.append({'gate': '<span class="app-flag depth-gate">Stopped at sign-in</span>', 'partial': '<span class="app-flag depth-partial">Part of form read</span>',
                      'full': '<span class="app-flag depth-full">Whole form read</span>'}.get(depth, ''))
    rows = []

    def row(dt, dd):
        if dd:
            rows.append(f'<dt>{dt}</dt><dd>{dd}</dd>')

    def text(k):
        return esc(curly(a[k])) if a.get(k) else ''
    if depth in ('not walked', 'none', ''):
        row('Applies through', text('system') or 'Not checked yet')
        row('Where the walk-through stopped', '<strong>Not walked through yet.</strong> ' + esc(curly(a.get('stopped') or 'This card was added on December 6, 2026 and its application has not been opened. Read the form before starting and note any questions here.')))
    else:
        row('Applies through', text('system'))
        row('How it works', text('how'))
        row('Account', text('account'))
        row('Résumé', text('resume'))
        row('Cover letter', text('cover_letter'))
        if a.get('steps'):
            row('Steps', ol(a['steps']))
        q = a.get('questions') or []
        note = f'<p class="app-note">{esc(curly(a["questions_note"]))}</p>' if a.get('questions_note') else ''
        if q:
            row(f'Questions they ask ({len(q)})', ol(q) + note)
        elif note or depth != 'unavailable':
            row('Questions they ask', (note or 'None seen on the pages that were opened.'))
        if a.get('required'):
            row('Required to apply', ol(a['required'], 'ul') if isinstance(a['required'], list) else text('required'))
        if a.get('optional'):
            row('Optional', esc(curly('; '.join(a['optional']) + '.')) if isinstance(a['optional'], list) else text('optional'))
        row('Self-identification', text('self_id'))
        if a.get('consents'):
            row('Agreements you make', esc(curly('; '.join(a['consents']) + '.')) if isinstance(a['consents'], list) else text('consents'))
        if a.get('checks'):
            row('Checks along the way', esc(curly('; '.join(a['checks']) + '.')) if isinstance(a['checks'], list) else text('checks'))
        lead = {'gate': 'Stopped at sign-in.', 'partial': 'Part of the form read.', 'full': 'Whole form read; nothing submitted.', 'unavailable': 'No live application found.'}.get(depth, '')
        row('Where the walk-through stopped', (f'<strong>{lead}</strong> ' if lead else '') + text('stopped'))
        row('Audit notes', text('notes'))
    url = a.get('url') or fallback_url
    links = f'<a class="inline-link" href="{attr(url)}" target="_blank" rel="noopener noreferrer">Application page ↗</a>' if url else ''
    links += f'<a class="inline-link" href="{REPO}research/application-audit.md#{cid.lower()}" target="_blank" rel="noopener noreferrer">Full audit entry</a>'
    return ('<details class="detail app-process"><summary>Online application: questions and résumé</summary><p class="app-flags">' + ''.join(f for f in flags if f)
            + '</p><dl>' + ''.join(rows) + '</dl><p class="research-links">' + links + '</p></details>')


# ---------- a new job card ----------
def render_card(c):
    cid = c['id']
    tags = ' '.join(t for t, on in (('bilingual', c.get('spanish')), ('public', c.get('public'))) if on)
    cats = c.get('cats') or []
    search = ' '.join(str(x) for x in [cid, c['employer'], c['title'], c['location'], c['pay'], c.get('kind', 'Board'), c.get('availability', 'board'),
                                        ' '.join(cats), 'public sector' if c.get('public') else '', 'Spanish bilingual' if c.get('spanish') else '',
                                        c.get('school') or '', ' '.join(c.get('key_terms') or [])] if x)
    src = c.get('source_label') or c.get('kind', 'Board')
    av = c.get('availability', 'board')
    tier = c.get('tier', 'B')
    top = (f'<div class="cardtop"><span class="rank {tier}">Tier {tier}</span><span class="source">{esc(src)}</span>'
           f'<span class="availability {av}" title="Checked {long_date(c.get("checked", "2026-12-06"))}">{AVAIL.get(av, AVAIL["board"])}</span></div>')
    cat_html = '<div class="cat-tags">' + ''.join(f'<span class="cat {CATS[n]}">{esc(n)}</span>' for n in cats if n in CATS) + '</div>' if any(n in CATS for n in cats) else ''
    school = f'<div class="school-flag" title="{SCHOOL_TITLE.get(c["school"], "This employer is a school")}">{SCHOOL_SVG}{esc(c["school"])}</div>' if c.get('school') else ''
    links = f'<a class="primary" href="{attr(c["url"])}" target="_blank" rel="noopener noreferrer">View job description <span aria-hidden="true">↗</span></a>'
    for alt in c.get('alt_urls') or []:
        label, url = (alt.get('label'), alt.get('url')) if isinstance(alt, dict) else ('Other listing', alt)
        links += f'<a class="secondary" href="{attr(url)}" target="_blank" rel="noopener noreferrer">{esc(label or "Other listing")} <span aria-hidden="true">↗</span></a>'
    dl = ''.join(f'<dt>{dt}</dt><dd>{esc(curly(c[k]))}</dd>' for dt, k in (('What they look for', 'REQ'), ('Preferred or worth confirming', 'PREF'), ('What the work involves', 'WORK')) if c.get(k))
    dl += '<dt>Résumé evidence to use</dt><dd></dd>'
    if c.get('TERMS'):
        dl += f'<dt>Work terms</dt><dd>{esc(curly(c["TERMS"]))}</dd>'
    rl = ''.join(f'<a class="inline-link" href="{attr(l["url"])}" target="_blank" rel="noopener noreferrer">{esc(l["label"])}</a>' for l in c.get('research_links') or [])
    # a closed or unconfirmed posting says so first, as the original cards in the closed groups do
    sn = c.get('status_note')
    note = f'<p><strong>{esc(curly(sn["lead"]))}</strong> {esc(curly(sn["text"]))}</p>' if sn else ''
    research = ('<details class="detail card-research"><summary>Posting check and résumé details</summary>' + note + '<dl>' + dl + '</dl>'
                + (f'<p class="research-links">{rl}</p>' if rl else '') + '</details>')
    name = attr(c['employer'])
    return (f'<article class="item" data-id="{cid}" data-tier="{c.get("tier", "B")}" data-search="{attr(search)}" data-kind="{attr(c.get("kind", "Board"))}"'
            + (f' data-tags="{tags}"' if tags else '') + '>' + top + cat_html + school
            + f'<h3>{esc(c["title"])}</h3><div class="company">{esc(c["employer"])}</div><div class="loc">⌖ {esc(c["location"])}</div><div class="pay">{esc(c["pay"])}</div>'
            + f'<p class="fit"><strong>Why it fits</strong> {esc(curly(c.get("why", "")))}</p><div class="actions">{links}</div>' + research + app_section(cid, c.get('app'), c['url'])
            + f'<div class="track"><label for="st-{cid}">My status</label><select id="st-{cid}" class="status" aria-label="Status for {name}">{STATUS}</select></div>'
            + f'<details class="notes"><summary>My notes</summary><textarea aria-label="Notes for {name}" placeholder="Contact, dates, follow-up…" rows="2"></textarea></details></article>')


# ---------- per-card updates ----------
def update_card(card, cid, gid, n, t):
    tier = gid.split('-', 1)[1]
    if tier in ('S', 'A', 'B', 'C'):
        card = re.sub(r'data-tier="[^"]*"', f'data-tier="{tier}"', card, count=1)
        card = re.sub(r'<span class="rank [SABC]">[^<]*</span>', f'<span class="rank {tier}">{tier}{n}</span>', card, count=1)
    card = re.sub(r'<p class="rz-match">.*?</p>', '', card, flags=re.S)
    card = re.sub(r'<button type="button" class="rz-open"[^>]*>.*?</button>', '', card, flags=re.S)
    search = re.search(r'data-search="([^"]*)"', card).group(1)
    search = re.sub(r' \| résumé: .*$', '', search)
    if t:
        old = re.search(r'<p class="fit"><strong>Why it fits</strong> (.*?)</p>', card, re.S).group(1)
        fit, ev = esc(curly(t['fit'])), esc(curly(t['ev']))
        if old != fit and attr(html.unescape(old)) in search:
            search = search.replace(attr(html.unescape(old)), '').replace('  ', ' ')
        card = re.sub(r'(<p class="fit"><strong>Why it fits</strong> ).*?(</p>)', lambda m: m.group(1) + fit + m.group(2), card, count=1, flags=re.S)
        card, k = re.subn(r'<dt>Résumé evidence to use(?: if applicable)?</dt><dd>.*?</dd>', lambda m: f'<dt>Résumé evidence to use</dt><dd>{ev}</dd>', card, count=1, flags=re.S)
        if not k:
            card = card.replace('</dl>', f'<dt>Résumé evidence to use</dt><dd>{ev}</dd></dl>', 1)
        label, desc, dots = LEVELS[t['level']]
        match = ('<p class="rz-match"><span class="rz-dots" aria-hidden="true">' + ''.join('<i class="on"></i>' if i < dots else '<i></i>' for i in range(4))
                 + f'</span><b>Résumé match: {label}</b><span>{desc}</span></p>')
        card = card.replace('<p class="fit">', match + '<p class="fit">', 1)
        search += f' | résumé: {label.lower()} match. {attr(t["fit"])}'
    else:
        card = re.sub(r'<dt>Résumé evidence to use(?: if applicable)?</dt><dd></dd>', '', card)
    card = re.sub(r'data-search="[^"]*"', lambda m: f'data-search="{search}"', card, count=1)
    button = f'<button type="button" class="rz-open" data-rz="{cid}">{DOC_SVG}Tailored résumé</button>'
    card, k = re.subn(r'(<div class="actions">.*?)(</div>)', lambda m: m.group(1) + button + m.group(2), card, count=1, flags=re.S)
    assert k == 1, cid
    return card


def group_html(gid, head, cards=None, clone=None, n=0):
    letter = gid.split('-', 1)[1]
    rank = f'<span class="rank big {letter}">{letter}</span>' if letter in ('S', 'A', 'B', 'C') else ''
    box = f'<div class="cards" data-clone="{clone}">' if clone is not None else '<div class="cards">'
    body = ('\n' + '\n'.join(cards)) if cards else ''
    return (f'<section class="tier-group" data-group="{gid}"><div class="group-heading">{rank}<div><h2>{esc(head[0])}</h2><p>{esc(head[1])}</p></div>'
            f'<span class="group-count">{plural(n, "result")}</span></div>{box}{body}</div></section>')


def replace_panel(page, pid, new):
    start = page.index(f'<section role="tabpanel" id="panel-{pid}"')
    nxt = [page.find(x, start + 10) for x in ('<section role="tabpanel"', '<footer')]
    end = min(x for x in nxt if x != -1)
    return page[:start] + new + page[end:]


def fill(text, tokens):
    def sub(m):
        if m.group(1) not in tokens:
            raise KeyError('unknown token ' + m.group(1))
        return str(tokens[m.group(1)])
    return re.sub(r'\{\{(\w+)\}\}', sub, text)


# ---------- distance from Tinley Park ----------
PLACE_SEP = re.compile(r'( / | and | or )')
DIST_BUTTON = re.compile(r' ?<button type="button" class="dist"[^>]*>[^<]*</button>')


def drive_time(p):
    if p.get('drive_text'):
        return p['drive_text']
    h, m = divmod(p['drive_min'], 60)
    return ' '.join(x for x in (f'{h} hr' if h else '', f'{m} min' if m else '') if x)


def dist_button(p):
    """The (~N mi) note after a place name; hovering over or tapping it shows the usual morning drive."""
    to, drive = (f' to {p["to"]}' if p.get('to') else ''), drive_time(p)
    if p.get('in_town'):
        note, label = 'in town', 'In Tinley Park'
    else:
        note, label = f'~{round(p["miles"])} mi', f'About {round(p["miles"])} miles from Tinley Park'
    return (f' <button type="button" class="dist" data-tip="{attr("Avg. morning drive" + to)}&#10;{attr(drive)}" '
            f'aria-label="{attr(f"{label}. Average morning drive{to}: {drive}")}">({note})</button>')


def add_distances(page):
    """Writes the distance note after each place named in a location line. Lines that name no known place stay as they are."""
    path = ROOT / 'research' / 'commutes.json'
    if not path.exists():
        return page, 0
    data = json.loads(path.read_text(encoding='utf-8'))
    places, spots = data['places'], data.get('chicago_spots', {})
    found = 0

    def line(m):
        nonlocal found
        text = html.unescape(DIST_BUTTON.sub('', m.group(1)))
        if re.match(r'(Illinois )?remote', text, re.I):
            return f'<div class="loc">⌖ {esc(text)}</div>'
        # only the first part names the workplace: "Westmont · Naperville listed", "Chicago · 53rd and Pulaski"
        cut = re.search(r' · |; ', text)
        head, rest = (text[:cut.start()], text[cut.start():]) if cut else (text, '')
        out = ''
        for part in PLACE_SEP.split(head):
            key = re.sub(r'(, IL \d{5}|, Indiana| area)$', '', part)
            if part == 'Chicago':
                key = next((v for k, v in spots.items() if k in text), 'Chicago')
            elif key == 'Chicago':
                key = ''  # "Chicago area" is the whole region
            out += esc(part)
            if key in places:
                out += dist_button(places[key])
                found += 1
        return f'<div class="loc">⌖ {out}{esc(rest)}</div>'
    page = re.sub(r'<div class="loc">⌖ (.*?)</div>', line, page)
    return page, found


# ---------- how long each posting has been up ----------
AGE_SPAN = re.compile(r'<span class="age[^"]*"[^>]*>.*?</span>', re.S)
FLAME_SVG = ('<svg class="flame" viewBox="0 0 16 16" aria-hidden="true" focusable="false">'
             '<path d="M8.4.5C9.9 2.6 12.6 5 12.6 9.9c0 3.5-2 5.6-4.6 5.6S3.4 13.5 3.4 10.7c0-2.4 1.3-4.1 2.5-5.4.1 1.3.6 2.2 1.4 2.7C7 5.3 7.4 2.6 8.4.5Z"/>'
             '<path class="core" d="M8.2 7.6c1.1 1.4 2.2 2.8 2.2 4.4 0 1.4-1 2.3-2.4 2.3-1.3 0-2.3-.9-2.3-2.1 0-1.3.9-2.2 1.7-3 .1.9.5 1.4 1 1.6.1-1.1 0-2.1-.2-3.2Z"/></svg>')
CLOCK_SVG = ('<svg class="clock" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill-rule="evenodd" '
             'd="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1Zm0 1.6a5.4 5.4 0 1 0 0 10.8A5.4 5.4 0 0 0 8 2.6ZM7.2 4h1.6v3.6l2.6 1.6-.8 1.4-3.4-2.1Z"/></svg>')


def long_range(a, b):
    """November 16 and November 22, 2026; the year once when both dates share it."""
    return (f'{long_date(a).rsplit(",", 1)[0]} and {long_date(b)}' if a[:4] == b[:4] else f'{long_date(a)} and {long_date(b)}')


def age_text(first, last, repost, day, new_days):
    """What the note says on the given day. The page script works this out again from the visitor's date, the same way."""
    lo = max(0, (day - date.fromisoformat(last)).days)
    hi = max(0, (day - date.fromisoformat(first)).days) if first else None
    n = ('today' if lo == 0 else '1 day' if lo == 1 else f'{lo} days') if lo == hi else (f'{lo}+ days' if hi is None else f'{lo}–{hi} days')
    if repost:
        return False, 'Reposted ' + (n if n == 'today' else n + ' ago')
    if hi is not None and hi <= new_days:
        return True, f'<b>New</b> · {n}'
    return False, f'Open {n}'


def add_ages(page, closed):
    """Puts the New badge, or how long the posting has been up, in the top row of each open job card that has a recorded posting date."""
    page = AGE_SPAN.sub('', page)
    path = ROOT / 'research' / 'posted-dates.json'
    if not path.exists():
        return page, 0, 0
    data = json.loads(path.read_text(encoding='utf-8'))
    day, new_days = date.fromisoformat(data['checked']), data['new_days']
    page, k = re.subn(r'const ageNew=\d+;', f'const ageNew={new_days};', page)
    assert k == 1, 'the page script has no ageNew setting'
    count = {'all': 0, 'new': 0}

    def card(m):
        cid, e = m.group(1), data['cards'].get(m.group(1))
        if not e or cid in closed:
            return m.group(0)
        first, last = (e['on'], e['on']) if 'on' in e else tuple(e['between']) if 'between' in e else ('', e['by'])
        repost = bool(e.get('repost'))
        when = ('Posted ' if not repost else 'Reposted ') + (long_date(first) if first == last else f'between {long_range(first, last)}' if first else f'on or before {long_date(last)}')
        tip = when + ('; the job itself is older' if repost else '') + ' — ' + e['source']
        is_new, text = age_text(first, last, repost, day, new_days)
        count['all'] += 1
        count['new'] += is_new
        span = (f'<span class="age{" new" if is_new else ""}"' + (f' data-from="{first}"' if first else '') + f' data-to="{last}"'
                + (' data-repost=""' if repost else '') + f' title="{attr(curly(tip))}">{FLAME_SVG}{CLOCK_SVG}<em>{text}</em></span>')
        top, k = re.subn(r'(<span class="availability[^>]*>[^<]*</span>)', lambda a: a.group(1) + span, m.group(0), count=1)
        assert k == 1, cid
        return top
    page = re.sub(r'<article class="item"[^>]*?data-id="([^"]+)"[^>]*><div class="cardtop">.*?</div>', card, page, flags=re.S)
    unknown = set(data['cards']) - set(re.findall(r'<article class="item"[^>]*?data-id="([^"]+)"', page))
    assert not unknown, f'posted-dates.json names cards that are not on the page: {sorted(unknown)}'
    return page, count['all'], count['new']


def main():
    page = (ROOT / 'index.html').read_text(encoding='utf-8')
    cfg = json.loads((ROOT / 'tools' / 'site-layout.json').read_text(encoding='utf-8'))
    layout, views, heads = cfg['layout'], cfg['views'], cfg['headings']
    tr_path = ROOT / 'research' / 'tailored-resumes.json'
    tailored = json.loads(tr_path.read_text(encoding='utf-8')) if tr_path.exists() else {'families': {}, 'jobs': {}}
    jobs = tailored.get('jobs', {})
    nc_path = PARTS / 'new-cards.json'
    new_cards = json.loads(nc_path.read_text(encoding='utf-8')) if nc_path.exists() else []

    # every job card now in the page, by id
    cards = {}
    for p in JOB_PANELS:
        a = page.index(f'<section role="tabpanel" id="panel-{p}"')
        b = min(x for x in (page.find('<section role="tabpanel"', a + 10), page.find('<footer', a)) if x != -1)
        for m in re.finditer(r'<article class="item"[^>]*?data-id="([^"]+)"[^>]*>.*?</article>', page[a:b], re.S):
            assert m.group(1) not in cards, 'duplicate card ' + m.group(1)
            cards[m.group(1)] = m.group(0)
    for c in new_cards:
        cards[c['id']] = render_card(c)

    placed = [i for ids in layout.values() for i in ids]
    assert len(placed) == len(set(placed)), 'a card is listed twice in the layout'
    missing, extra = set(cards) - set(placed), set(placed) - set(cards)
    assert not missing and not extra, f'layout mismatch: not placed {sorted(missing)}; unknown {sorted(extra)}'

    info = {}
    for gid, ids in layout.items():
        for n, cid in enumerate(ids, 1):
            cards[cid] = update_card(cards[cid], cid, gid, n, jobs.get(cid))
            m = re.search(r'<article class="item"[^>]*>', cards[cid]).group(0)
            info[cid] = {'tier': re.search(r'data-tier="([^"]*)"', m).group(1), 'tags': (re.search(r'data-tags="([^"]*)"', m) or [None, ''])[1], 'group': gid,
                         'closed': gid.endswith('-closed')}

    # the Bilingual and Public sector tabs list the same cards again
    for view in ('bilingual', 'public'):
        want = {i for i, v in info.items() if view in v['tags'].split()}
        got = [i for g, ids in views.items() if g.startswith(view + '-') for i in ids]
        assert len(got) == len(set(got)) and set(got) == want, f'{view} view mismatch: missing {sorted(want - set(got))}; extra {sorted(set(got) - want)}'
        for g, ids in views.items():
            if g.startswith(view + '-'):
                wrong = [i for i in ids if info[i]['closed'] != g.endswith('-closed')]
                assert not wrong, f'{g}: closed cards belong in the closed group and open ones outside it: {wrong}'

    counts = {p: sum(len(ids) for g, ids in layout.items() if g.startswith(p + '-')) for p in JOB_PANELS}
    counts['bilingual'] = sum(len(ids) for g, ids in views.items() if g.startswith('bilingual-'))
    counts['public'] = sum(len(ids) for g, ids in views.items() if g.startswith('public-'))
    counts['watch'] = len(re.findall(r'<article class="item"', page[page.index('id="panel-watch"'):page.index('id="panel-strong"')]))
    n_jobs = len(placed)
    n_closed = sum(1 for v in info.values() if v['closed'])
    tokens = {
        'n_jobs': n_jobs, 'n_open': n_jobs - n_closed, 'n_closed': n_closed, 'n_tailored': sum(1 for i in placed if i in jobs), 'n_new': sum(1 for c in new_cards if c.get('added', '2026-12-06') == '2026-12-06'),
        'n_added': sum(1 for c in new_cards if c.get('added') == '2026-12-08'),
        'n_added12': sum(1 for c in new_cards if c.get('added') == '2026-12-12'),
        'n_added14': sum(1 for c in new_cards if c.get('added') == '2026-12-14'),
        'n_added15': sum(1 for c in new_cards if c.get('added') == '2026-12-15'),
        'n_added22': sum(1 for c in new_cards if c.get('added') == '2026-12-22'),
        'n_strong': counts['strong'], 'n_stretch': counts['stretch'], 'n_bridge': counts['bridge'], 'n_near': counts['near'],
        'n_bilingual': counts['bilingual'], 'n_public': counts['public'], 'n_watch': counts['watch'], 'repo': REPO,
        'n_moved': sum(1 for i, v in info.items() if i.split('-')[0] in JOB_PANELS and i.split('-')[0] != v['group'].split('-')[0] and not any(c['id'] == i for c in new_cards)),
    }

    # job panels
    for p in JOB_PANELS:
        groups = ''.join(group_html(g, heads[g], [cards[i] for i in ids], n=len(ids)) for g, ids in layout.items() if g.startswith(p + '-') and ids)
        hidden = '' if p == 'strong' else ' hidden'
        h2, sub = heads[p]
        page = replace_panel(page, p, f'<section role="tabpanel" id="panel-{p}" aria-labelledby="tab-{p}" data-panel="{p}"{hidden}><div class="panel-heading"><h2>{esc(h2)}</h2><p>{esc(fill(sub, tokens))}</p></div>{groups}</section>')
    for view in ('bilingual', 'public'):
        groups = ''
        for g, ids in views.items():
            if not g.startswith(view + '-') or not ids:
                continue
            closed = g.endswith('-closed')
            clone = ' '.join(f'{i}:Tier_{info[i]["tier"]}' if closed else f'{i}:{g.split("-")[1]}{n}' for n, i in enumerate(ids, 1))
            groups += group_html(g, heads[g], clone=clone, n=len(ids))
        h2, sub = heads[view]
        page = replace_panel(page, view, f'<section role="tabpanel" id="panel-{view}" aria-labelledby="tab-{view}" data-panel="{view}" data-view="{view}" hidden><div class="panel-heading"><h2>{esc(h2)}</h2><p>{esc(sub)}</p></div>{groups}</section>')

    # profile and guide tabs
    titles = {}
    for cid, card in cards.items():
        titles[cid] = (html.unescape(re.search(r'<h3>(.*?)</h3>', card, re.S).group(1)), html.unescape(re.search(r'<div class="company">(.*?)</div>', card, re.S).group(1)))
    leads = ''
    for n, lead in enumerate(cfg.get('leads', []), 1):
        assert lead['id'] in info and not info[lead['id']]['closed'], f'lead {lead["id"]} is not an open card'
        title, company = titles[lead['id']]
        leads += f'<tr><td>{n}</td><td>{esc(company)} — {esc(title)}</td><td>{esc(lead["why"])}</td></tr>'
    profile = fill((PARTS / 'profile.html').read_text(encoding='utf-8').strip(), tokens)
    guide = fill((PARTS / 'guide.html').read_text(encoding='utf-8').strip(), tokens).replace('<!--leads-->', leads)
    if 'id="panel-profile"' in page:
        page = replace_panel(page, 'profile', '')
    page = replace_panel(page, 'guide', profile + guide)

    # tabs and the row of counts
    tabs = [('profile', '◉', 'Profile & résumé', None), ('watch', '▦', 'Employers', counts['watch']), ('strong', '✓', 'Strong fit', counts['strong']),
            ('stretch', '↗', 'Stretch jobs', counts['stretch']), ('bridge', '◇', 'Degree bridge', counts['bridge']), ('bilingual', 'Ñ', 'Bilingual', counts['bilingual']),
            ('public', '⌂', 'Public sector', counts['public']), ('near', '≈', 'Near misses', counts['near']), ('guide', '☰', 'Search guide', None)]
    nav = ''.join(f'<button role="tab" id="tab-{k}" aria-controls="panel-{k}" aria-selected="{"true" if k == "strong" else "false"}" data-tab="{k}"><span class="navicon">{i}</span>'
                  f'<span>{esc(label)}</span>' + (f'<small>{n}</small>' if n is not None else '') + '</button>' for k, i, label, n in tabs)
    page, k = re.subn(r'(<nav class="tabs"[^>]*>).*?(</nav>)', lambda m: m.group(1) + nav + m.group(2), page, count=1, flags=re.S)
    assert k == 1
    metrics = ''.join(f'<button class="metric" data-jump="{k}"><span class="mi">{i}</span><div><b>{n}</b><span>{esc(label)}</span></div></button>' for k, i, label, n in tabs if n is not None)
    metrics += f'<button class="metric" data-jump="profile"><span class="mi">✎</span><div><b>{tokens["n_tailored"]}</b><span>Tailored résumés</span></div></button>'
    page, k = re.subn(r'<div class="metrics">.*?</div></button></div>', lambda m: '<div class="metrics">' + metrics + '</div>', page, count=1, flags=re.S)
    assert k == 1

    # hero and footer
    page, k = re.subn(r'(<header class="hero"><div class="shell"><div class="eyebrow">[^<]*</div><h1>[^<]*</h1><p>).*?(</p>)', lambda m: m.group(1) + esc(cfg['hero']) + m.group(2), page, count=1, flags=re.S)
    assert k == 1
    page, k = re.subn(r'<footer>.*?</footer>', lambda m: '<footer>' + esc(fill(cfg['footer'], tokens)) + '</footer>', page, count=1, flags=re.S)
    assert k == 1

    # styles
    css = (PARTS / 'resume-tools.css').read_text(encoding='utf-8').strip()
    block = '/* resume-tools:start */\n' + css + '\n/* resume-tools:end */'
    if '/* resume-tools:start */' in page:
        page = re.sub(r'/\* resume-tools:start \*/.*?/\* resume-tools:end \*/', lambda m: block, page, count=1, flags=re.S)
    else:
        page = page.replace('</style>', block + '\n</style>', 1)
    page = re.sub(r'(\.metrics\{display:grid;grid-template-columns:repeat\()\d(,1fr\))', r'\g<1>8\2', page, count=1)

    # the page script: the profile tab has no cards to filter, like the guide
    if 'const plain=' not in page:
        page = page.replace("let active='strong';", "let active='strong';const plain=t=>t==='guide'||t==='profile';", 1)
        for old, new in (("$('#result').textContent=active==='guide'?", "$('#result').textContent=plain(active)?"), ("$('#empty').hidden=active==='guide'||count>0", "$('#empty').hidden=plain(active)||count>0"),
                         ("$('#filterbar').hidden=tab==='guide'", "$('#filterbar').hidden=plain(tab)")):
            assert page.count(old) == 1, old
            page = page.replace(old, new)
    # the tailoring text the page loads on demand: no "why it fits" or evidence notes (those are on the cards)
    data = {'families': tailored.get('families', {}), 'jobs': {}}
    for cid in placed:
        if cid in jobs:
            j = {k: v for k, v in jobs[cid].items() if k not in ('id', 'fit', 'ev')}
            j['title'], j['company'] = titles[cid]
            data['jobs'][cid] = j
    body = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    # the address of each script changes whenever its content does, so no browser keeps an old copy
    digest = hashlib.md5()
    lock = ROOT / 'assets' / 'details-lock.js'
    for part in (body.encode('utf-8'), (ROOT / 'assets' / 'resume-engine.js').read_bytes(), (ROOT / 'assets' / 'resume-ui.js').read_bytes()) + ((lock.read_bytes(),) if lock.exists() else ()):
        digest.update(part)
    version = cfg.get('version', '1') + '-' + digest.hexdigest()[:8]
    (ROOT / 'assets').mkdir(exist_ok=True)
    (ROOT / 'assets' / 'tailored-data.js').write_text('/* Generated by tools/build_site.py from research/tailored-resumes.json. No personal details. */\nwindow.RZ_DATA=' + '{"v":' + json.dumps(version) + ',' + body[1:] + ';\n', encoding='utf-8')

    page = re.sub(r'<script src="assets/resume-engine\.js[^"]*"></script>(<script src="assets/details-lock\.js[^"]*"></script>)?<script src="assets/resume-ui\.js[^"]*"></script>', '', page)
    scripts = (f'<script src="assets/resume-engine.js?v={version}"></script>'
               + (f'<script src="assets/details-lock.js?v={version}"></script>' if lock.exists() else '')
               + f'<script src="assets/resume-ui.js?v={version}"></script>')
    page = page.replace('</body>', scripts + '</body>', 1)
    # the encrypted copy goes stale when the private details or the questions change after it was written
    stale = [p.name for p in (ROOT / 'private' / 'candidate.private.json', ROOT / 'private' / 'unlock.json')
             if p.exists() and lock.exists() and p.stat().st_mtime > lock.stat().st_mtime]
    if stale:
        print(f'Note: {" and ".join(stale)} changed after assets/details-lock.js was written. Run node tools/lock-details.mjs, then build again.')

    # every card's location line, the Employers tab included
    page, n_dist = add_distances(page)
    # how long each open posting has been up
    page, n_age, n_new = add_ages(page, {i for i, v in info.items() if v['closed']})

    (ROOT / 'index.html').write_text(page, encoding='utf-8')

    print(f'{n_jobs} job cards ({n_closed} closed or unconfirmed), {tokens["n_tailored"]} with a tailored résumé, {len(new_cards)} new; '
          + ', '.join(f'{k} {v}' for k, v in counts.items()) + f'; {n_dist} distance notes; {n_age} posting dates, {n_new} of them new on the check date')


if __name__ == '__main__':
    sys.exit(main())
