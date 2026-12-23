#!/usr/bin/env python3
"""Checks the tailored résumé wording against the honesty and format rules in research/resume-tailoring-method.md.

Usage: python3 tools/validate_tailoring.py [FILE.json]
With no file it checks research/tailored-resumes.json. Exit status 1 if any rule is broken.

What it enforces, for every job:
  - every bullet names the line(s) it rests on: the original résumé (R1–R7, A1–A6) or a fact the candidate confirmed
    on December 7, 2026 (A7, phone, collections, disputes, cashapp, spanish), and enough of the original is used
  - a bullet that states a confirmed fact (calls, collections, deductions or disputes, posting payments, Spanish)
    names that fact's id, and collections, disputes and payment posting stay under Credit Representative
  - nothing the résumé and the confirmed facts do not show appears in the summary, skills or bullets: no software
    beyond Excel, Word and Outlook, no payables, invoicing or billing work, aging reports, payment plans,
    negotiating, chargebacks, credit memos, returns, lockbox or wire processing, fraud, cash handling, sales, typing
    speed, supervising, training, reporting, written Spanish, translation, degrees or outcome claims
  - no numbers other than those on the original (B2B, Net 30, "2+ years")
  - listed keywords really appear in the résumé text and are terms from the listing, not filler words
  - "add if true" lines and gap keys use only the open confirmation keys (not the confirmed ones)
  - no side note counts him out of a job ("long shot", "falls short", "a likelier route" and the like)
  - nothing says he is a student: no enrollment, classes, coursework or "in college" in the headline, summary, aim,
    skills or bullets (December 22, 2026), and no side note asks him to say it. The Education entry is the only place
    the college appears; an aim may name a college or a "Student Accounts" title when that is the employer or the job
  - nothing that identifies the candidate (checked against private/identifiers.txt when that file exists)
"""
import json, re, sys
from pathlib import Path

# Confirmed December 7, 2026: these are facts now, printed on every version where the listing asks for them.
CONFIRMED = {'phone','collections','disputes','cashapp','spanish_work'}
BOOL_KEYS = {'aging','reports','invoices','creditapps','fraud','sales_cs','trained','spanish_written','cash','tenkey'}
VALUE_KEYS = {'erp','excel','office_more','typing','program','earlier','license'}
LEVELS = {'direct','close','adjacent','reach'}
R = {f'R{i}' for i in range(1, 8)}
A = {f'A{i}' for i in range(1, 8)}          # A7: reconciled accounts and researched discrepancies as Credit Assistant too
C = {'phone', 'collections', 'disputes', 'cashapp', 'spanish'}   # confirmed facts, usable as source ids
REP_OK = R | C
ASST_OK = A | {'phone', 'spanish'}

# Terms the source résumé does not support. Checked in sum, skills, rep, asst (not aim, not opt).
BANNED = [
 (r'\bSAP\b', 0), (r'oracle', re.I), (r'netsuite', re.I), (r'quickbooks', re.I), (r'dynamics', re.I), (r'\bD365\b', 0),
 (r'AS/?400', re.I), (r'salesforce', re.I), (r'\bCRM\b', 0), (r'power ?bi', re.I), (r'\bTeams\b', 0), (r'powerpoint', re.I),
 (r'google', re.I), (r'10[- ]key|ten[- ]key', re.I), (r'\bERP\b', 0), (r'jd edwards', re.I), (r'epicor', re.I), (r'\bsage\b', re.I),
 (r'workday', re.I), (r'\bADP\b', 0), (r'(microsoft|ms) access', re.I), (r'sharepoint', re.I), (r'\bMRP\b', 0),
 (r'accounts payable', re.I), (r'\bA/?P\b', 0), (r'vendor', re.I), (r'three[- ]way|3[- ]way', re.I), (r'purchas', re.I),
 (r'payroll', re.I), (r'general ledger', re.I), (r'\bGL\b', 0), (r'journal entr', re.I), (r'month[- ]end', re.I), (r'bookkeep', re.I),
 (r'\bbilling\b|\bbilled\b', re.I), (r'\binvoic', re.I),
 (r'collection agenc|write[- ]?offs?|bad debt|\bDSO\b|settlement', re.I), (r'payment plan', re.I), (r'negotiat', re.I), (r'\baging\b', re.I),
 (r'lockbox|\bACH\b|\bwires?\b|deposits?\b', re.I), (r'chargeback', re.I), (r'credit memo', re.I), (r'\breturns\b', re.I), (r'\brefund', re.I),
 (r'credit application', re.I), (r'credit report', re.I), (r'trade reference', re.I), (r'financial statement', re.I),
 (r'fraud', re.I), (r'cash[- ]handling|cash drawer|\bteller', re.I), (r'\bsales\b', re.I), (r'quota', re.I), (r'upsell', re.I), (r'referral', re.I),
 (r'\bwpm\b|words per minute|typing', re.I),
 (r'supervis', re.I), (r'\btrain(ed|ing)\b', re.I), (r'\breports?\b|\breporting\b', re.I),
 (r'translat|interpret|written spanish|spanish[^.|]{0,40}cowork|cowork[^.|]{0,40}spanish', re.I),
 (r'\bdegree\b|bachelor|associate\'?s?\b(?! )|\bassociate degree|certificat|certified|(?<!high school )\bdiploma\b', re.I),
 (r'\breduc(ed|ing)\b|\bimprov|\bincreas(ed|ing)\b|\bsaved\b|\bachiev|\bexceed', re.I),
 (r'\bexpert\b|extensive|proven track record|seasoned|results[- ]driven|\bdynamic\b|passionate', re.I),
 (r'\b(I|my|me)\b', 0),
]
def private_names():
    """Strings that identify the candidate. They live only in private/identifiers.txt, which is never committed."""
    p = Path(__file__).resolve().parent.parent / 'private' / 'identifiers.txt'
    if not p.exists():
        return []
    return [l.strip() for l in p.read_text(encoding='utf-8').splitlines() if l.strip() and not l.startswith('#')]


NAMES = private_names()
# Single words that say nothing about a listing; they may not be counted as listing keywords.
FILLER = set("""work working works worked day days daily year years month months week weekly email emails team teams time timely job jobs
role roles duties duty ability able strong good great excellent skills skill experience experienced knowledge required requirements
preferred plus position company companies business office staff support help need needs must including other various general
related information detail details people person professional professionally efficiently accurately accurate
address checked check name names form forms
department departments open confirm confirmed range full representative handle handled handles respond manage""".split())
OPT_SOFTWARE = BANNED[:23]
# Phrases that use a banned word but state a confirmed fact; blanked out before the banned-term check.
ALLOW = [r'billing disputes?', r'(past[- ]due|overdue|open|unpaid|outstanding|disputed) invoices?', r'payments? (applied )?to (open |outstanding |customer )?invoices',
         r'invoices? disputes?']
# The résumé leads with experience. He is never described as a student (December 22, 2026).
STUDENT = re.compile(r'\benroll?(ed|ment)\b|\bstudents?\b|in school\b|community college|\bcolleges?\b|coursework|\bclass(es|work)\b|semester|freshman|sophomore|undergraduate|currently (studying|attending|pursuing)|working toward', re.I)
STUDENT_AIM = re.compile(r'\benrolled\b|in school\b|coursework|\bclass(es|work)\b|semester|undergraduate|currently (studying|attending|pursuing)|(as|while) an? .{0,30}student|(college|university) student|working toward', re.I)
STUDENT_NOTE = re.compile(r'(current(ly)?|community college) enroll(ed|ment)|(name|naming|mention|noting|state) .{0,30}(enrollment|community college)|enrolled in (community )?college|community college (is )?(under way|in progress)', re.I)
DISCOURAGE = re.compile(r'long ?shot|likelier route|likelier path|unlikely|short of the|falls? short|not a fit|apply elsewhere|consider (other|skipping)|well short|senior role .{0,40} he (does not|doesn.t) have', re.I)

def words(s): return len(re.findall(r"[^\s|]+", s or ''))

def check_digits(text):
    t = re.sub(r'B2B', '', text)
    t = re.sub(r'Net[- ]30', '', t, flags=re.I)
    t = re.sub(r'\b2\+ years', '', t)
    return re.findall(r'\d[\d,.]*%?', t)

def main():
    path = sys.argv[1] if len(sys.argv) > 1 else str(Path(__file__).resolve().parent.parent / 'research' / 'tailored-resumes.json')
    out = json.load(open(path, encoding='utf-8'))
    if isinstance(out, dict) and 'jobs' in out:
        out = [dict(v, id=k) for k, v in out['jobs'].items()]
    elif isinstance(out, dict):
        out = [dict(v, id=k) for k, v in out.items()]
    batch = json.load(open(sys.argv[2], encoding='utf-8')) if len(sys.argv) > 2 else None
    errs, warns = [], []
    E = lambda i, m: errs.append(f'ERROR {i}: {m}')
    W = lambda i, m: warns.append(f'WARN  {i}: {m}')
    if not isinstance(out, list):
        print('ERROR: top level must be a JSON array'); sys.exit(1)
    if batch is not None:
        want = [b['id'] for b in batch]; got = [o.get('id') for o in out]
        for i in want:
            if i not in got: errs.append(f'ERROR {i}: missing from output')
        for i in got:
            if i not in want: errs.append(f'ERROR {i}: not in this batch')
        if len(got) != len(set(got)): errs.append('ERROR: duplicate ids')
    for o in out:
        i = o.get('id', '?')
        for f in ('level','fit','ev','head','sum','aim','skills','rep','asst','kw','met','gaps','opt','screen'):
            if f not in o: E(i, f'missing field {f}')
        if any(f not in o for f in ('level','fit','ev','head','sum','aim','skills','rep','asst','kw','met','gaps','opt','screen')): continue
        if o['level'] not in LEVELS: E(i, f"level '{o['level']}' not one of {sorted(LEVELS)}")
        for f, lim in (('fit', 55), ('ev', 50), ('sum', 66), ('aim', 33)):
            if not isinstance(o[f], str) or not o[f].strip(): E(i, f'{f} empty')
            elif words(o[f]) > lim: E(i, f'{f} is {words(o[f])} words (limit {lim})')
        hw = words(o['head'])
        if not 3 <= hw <= 11: E(i, f'head is {hw} words (4–9)')
        if 'Credit Representative' not in o['head']: W(i, 'head does not contain "Credit Representative"')
        sk = o['skills']
        if not (isinstance(sk, list) and 8 <= len(sk) <= 11): E(i, f'skills has {len(sk) if isinstance(sk, list) else "?"} items (8–11)')
        else:
            for s in sk:
                if words(s) > 7: E(i, f'skill too long: {s!r}')
            if not any('Excel' in s for s in sk): E(i, 'skills must include the Microsoft Office item (Excel, Word, Outlook)')
        for f, lo, hi, ok in (('rep', 5, 7, REP_OK), ('asst', 4, 6, ASST_OK)):
            bl = o[f]
            if not (isinstance(bl, list) and lo <= len(bl) <= hi): E(i, f'{f} has {len(bl) if isinstance(bl, list) else "?"} bullets ({lo}–{hi})'); continue
            used = set()
            for b in bl:
                if not isinstance(b, dict) or 't' not in b or 's' not in b: E(i, f'{f} bullet must be {{"t","s"}}'); continue
                if words(b['t']) > 33: E(i, f'{f} bullet is {words(b["t"])} words (limit 30): {b["t"][:60]}…')
                if not b['t'].rstrip().endswith('.'): E(i, f'{f} bullet must end with a period: {b["t"][:60]}')
                if not b['s'] or any(x not in ok for x in b['s']): E(i, f'{f} bullet has bad source ids {b["s"]}')
                used |= set(b['s']) & (R | A)
                if re.match(r'(Responsible for|Manage |Conduct |Handle |Reconcile |Assist |Respond |Research )', b['t']): E(i, f'{f} bullet must be past tense, no "Responsible for": {b["t"][:50]}')
            need = 5 if f == 'rep' else 4
            if len(used) < need: E(i, f'{f} draws on only {len(used)} source bullets (need {need}+)')
            if f == 'rep' and 'R1' not in used: W(i, 'rep does not use R1 (the high-value portfolio)')
        base = ' \n '.join([o['sum']] + list(o['skills']) + [b.get('t', '') for b in o['rep'] if isinstance(b, dict)] + [b.get('t', '') for b in o['asst'] if isinstance(b, dict)])
        chk = base
        for a_ in ALLOW: chk = re.sub(a_, ' ', chk, flags=re.I)
        for pat, fl in BANNED:
            m = re.search(pat, chk, fl)
            if m: E(i, f'unsupported term in sum/skills/bullets: "{m.group(0)}" …{chk[max(0, m.start()-40):m.end()+30]!r}')
        for b in o['asst']:
            if isinstance(b, dict) and re.search(r'collect|past[- ]due|overdue|delinquen|deduction|short[- ]pa|dispute|cash application|(appl|post)(y|ied|ed|ing) (customer )?payments', b.get('t', ''), re.I):
                E(i, f'asst bullet claims a Credit Representative task (collections, disputes, payments): {b["t"][:70]}')
        for b in o['rep'] + o['asst']:
            if not isinstance(b, dict): continue
            t_, s_ = b.get('t', ''), set(b.get('s', []))
            for key, pat_ in (('phone', r'\bcall(s|ed|ing)?\b|phone'), ('collections', r'collect|past[- ]due|overdue|delinquen|payment (commitments?|promises?)|promises? to pay'),
                              ('disputes', r'deduction|short[- ]pa|dispute'), ('cashapp', r'cash application|(appl|post)(y|ied|ed|ing) (customer |incoming )?payments|payment posting'),
                              ('spanish', r'spanish')):
                if re.search(pat_, t_, re.I) and key not in s_: E(i, f'bullet states a confirmed fact without its source id {key!r}: {t_[:70]}')
        notes = ' \n '.join([o['fit'], o['ev']] + list(o['met']) + [g.get('g', '') + ' ' + g.get('how', '') for g in o['gaps'] if isinstance(g, dict)] + list(o['screen']))
        m = DISCOURAGE.search(notes)
        if m: E(i, f'side note counts him out: "{m.group(0)}" …{notes[max(0, m.start()-60):m.end()+40]!r}')
        m = STUDENT.search(o['head'] + ' \n ' + base)
        if m: E(i, f'says or implies he is a student in head/sum/skills/bullets: "{m.group(0)}"')
        m = STUDENT_AIM.search(o['aim'])
        if m: E(i, f'aim says he is a student: "{m.group(0)}"')
        m = STUDENT_NOTE.search(notes)
        if m: E(i, f'side note leans on enrollment: "{m.group(0)}" …{notes[max(0, m.start()-50):m.end()+30]!r}')
        d = check_digits(base)
        if d: E(i, f'numbers not in the source résumé: {d}')
        alltext = json.dumps(o, ensure_ascii=False)
        for pat in NAMES:
            if pat.lower() in alltext.lower(): E(i, 'identifying text present (see private/identifiers.txt)')
        if re.search(r'\s[—–]\s|—', alltext): E(i, 'dash used as punctuation (use commas, colons or separate sentences)')
        if '\n' in ''.join(str(v) for v in o.values() if isinstance(v, str)): E(i, 'line break inside a string')
        if not re.search(r'seeking|looking to|aiming|ready to|hoping to|applying', o['aim'], re.I): W(i, f'aim should read as an aim: {o["aim"]!r}')
        kw = o['kw']
        if not (isinstance(kw, list) and len(kw) <= 14): E(i, f'kw has {len(kw) if isinstance(kw, list) else "?"} items (at most 14; a thin listing may have none)')
        else:
            low = base.lower()
            for k in kw:
                if k.lower() not in low: E(i, f'kw "{k}" does not appear verbatim in sum/skills/bullets')
                if k.lower() in FILLER: E(i, f'kw "{k}" is a filler word, not a term from the listing')
        if not (isinstance(o['met'], list) and 3 <= len(o['met']) <= 6): E(i, f'met has {len(o["met"])} items (3–6)')
        g = o['gaps']
        if not (isinstance(g, list) and len(g) <= 5): E(i, 'gaps must be a list of at most 5')
        else:
            for x in g:
                if not isinstance(x, dict) or 'g' not in x or 'how' not in x: E(i, 'gap must be {"g","how"[,"k"]}'); continue
                if words(x['g']) > 14: E(i, f'gap name too long: {x["g"]!r}')
                if words(x['how']) > 34: E(i, f'gap advice is {words(x["how"])} words (limit 30)')
                if 'k' in x and x['k'] in CONFIRMED: E(i, f'gap key {x["k"]!r} is confirmed now; move it to met and the résumé')
                elif 'k' in x and x['k'] not in BOOL_KEYS | VALUE_KEYS: E(i, f'gap key {x["k"]!r} is not a known key')
        op = o['opt']
        if not (isinstance(op, list) and len(op) <= 5): E(i, 'opt must be a list of at most 5')
        else:
            for x in op:
                if not isinstance(x, dict) or not {'k', 't', 'to'} <= set(x): E(i, 'opt must be {"k","t","to"}'); continue
                if x['k'] in CONFIRMED: E(i, f'opt key {x["k"]!r} is confirmed now; its line belongs in the résumé, not in opt')
                elif x['k'] not in BOOL_KEYS: E(i, f'opt key {x["k"]!r} is not one of the confirm keys')
                if x['to'] not in ('rep', 'asst', 'skills'): E(i, f'opt "to" must be rep, asst or skills')
                if x['to'] != 'skills' and (words(x['t']) > 33 or not x['t'].rstrip().endswith('.')): E(i, f'opt bullet too long or no period: {x["t"][:60]}')
                if x['to'] == 'skills' and words(x['t']) > 7: E(i, f'opt skill too long: {x["t"]!r}')
                for pat, fl in OPT_SOFTWARE:
                    if x['k'] != 'tenkey' and re.search(pat, x['t'], fl): E(i, f'opt line names software/tool: {x["t"][:60]}')
                if check_digits(x['t']): E(i, f'opt line has a number: {x["t"][:60]}')
            ks = [x.get('k') for x in op if isinstance(x, dict)]
            if len(ks) != len(set(ks)): E(i, 'opt has two lines for the same key')
        sc = o['screen']
        if not (isinstance(sc, list) and len(sc) <= 4): E(i, 'screen must be a list of at most 4')
        else:
            for x in sc:
                if words(x) > 34: E(i, f'screen item is {words(x)} words (limit 30)')
    for w in warns: print(w)
    for e in errs: print(e)
    print(f'{len(out)} jobs checked: {len(errs)} errors, {len(warns)} warnings')
    sys.exit(1 if errs else 0)

if __name__ == '__main__':
    main()
