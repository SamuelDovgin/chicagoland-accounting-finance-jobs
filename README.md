# Chicagoland accounting and finance jobs

[Open the career search site](https://samueldovgin.github.io/chicagoland-accounting-finance-jobs/)

A Tinley Park–centered job search site built around one candidate’s résumé: about two and a half years of B2B credit and accounts receivable work at a wholesale distributor, bilingual in English and Spanish, now enrolled at a community college. It holds 733 job cards and a 120-employer watchlist. Every open job card has a version of the résumé rewritten for that listing, with a PDF preview, and all but 571 of the cards have a recorded walk-through of the online application (none of the 548 added on December 8, 12 and 14 has been opened yet).

Nothing readable in this repository identifies the candidate. The name, contact details, employer, schools and exact dates are published only in encrypted form, and a browser shows the résumés only after two questions are answered there once ([Privacy](#privacy)).

## What is on the site

- **Profile & résumé**: what the résumé shows and does not show, what employers call that experience, the target roles, the checklist of “add if true” statements, a box for personal details kept on the device, and a tool that tailors the résumé to any listing pasted in.
- **Strong fit** (121): the candidate’s own line of work. Credit, collections, receivables, order-to-cash and customer account support, whatever years, degree or software a listing asks for.
- **Stretch** (195): a step sideways or a level up. Senior credit and receivables jobs, experienced payables, fraud and risk, banking and lending, claims, healthcare billing and public-sector office work. It reaches on purpose.
- **Degree bridge** (94): entry accounting, payables, payroll and purchasing jobs, and employers with tuition help, for someone studying toward a business or accounting degree.
- **Near misses** (192): jobs with a catch in the terms, not the experience: pay not posted, part time, a long drive, pay under target or evening hours.
- **Bilingual** (69) and **Public sector** (102): the same cards again, filtered. A status or note saved in one place shows in both.
- **Employer watchlist** (120) and **Search guide**: where to look next, the search terms that match the résumé, and interview questions.

A stated minimum is never a reason to hide a job. If a listing asks for more years, a degree or software the résumé does not show, the card says so in a note and stays where the work puts it. Each open card shows a **résumé match** (Direct, Close, Adjacent or Reach), tags for the kind of employer, and a purple graduation-cap badge when the employer is a school district or college. 36 cards that were closed or unconfirmed when last checked stay at the bottom of their lists so saved notes are not lost.

Each location line, on the job cards and the watchlist, gives the rough straight-line distance from Tinley Park after each place, for example Naperville (~22 mi). Hovering over that note, or tapping it on a phone, shows a small tooltip with the usual weekday morning drive, from Google Maps for a 7:30 AM Wednesday departure; plain “Chicago” is measured to the Loop. Remote jobs and lines that name only a region have no note.

The top row of an open job card also says how long the posting has been up, when the research recorded its date. A posting at most 7 days old gets an orange flame **New** badge; an older one gets a quiet “Open 24 days”, a range such as “Open 8–14 days” when the job board gave only a rough age, and “Reposted 4 days ago” when all that was seen was a repost. The page counts from the visitor’s own date, so the numbers stay current between checks, and hovering over the note shows the posting date and where it came from.

## Tailored résumés

Every job card has a **Tailored résumé** button. It opens a preview of the résumé rewritten for that listing: the same facts, the listing’s own vocabulary, the most relevant lines first. From there you can download a PDF, copy plain text for a form that wants the résumé pasted in, and see:

- which stated requirements the résumé already covers, and which words from the listing now appear in it;
- what the listing asks for that the résumé does not show, with an honest way to handle each;
- “add if true” lines, for things that are probably true but not written on the résumé (aging reports, the system used, typing speed). They stay out until the candidate ticks the statement. Phone work, collections, disputes and deductions, posting payments and Spanish with customers began on this list; they were confirmed on December 7, 2026 and are now written in wherever a listing asks for them;
- what in the application can screen someone out: tests, required questions and closing dates;
- where every line comes from: the original résumé or a confirmed fact.

Nothing is invented. Every line rests on a line of the original résumé or on a fact the candidate confirmed, and a checker enforces it. 720 of the 733 cards have their own version, nine of them for postings that closed or passed their apply-by date on December 7 or 8; the other 13 cards (closed postings) and any listing pasted into the Profile & résumé tab get one built from the closest of six base versions. The PDF is written in the browser as plain, selectable, one-column text, the layout applicant tracking systems read most reliably. [How the tailored résumés are built](research/resume-tailoring-method.md) has the rules in full.

## Privacy

- `private/` holds the original résumé, the personal details and the generated PDFs. `.gitignore` excludes it, so it is never committed or published.
- Opened from the owner’s computer (`python3 -m http.server 8765` in this folder, then `http://localhost:8765`), the page reads `private/candidate.private.json` and every résumé fills in. Add `?public` to the address to see the page as everyone else does.
- Anywhere else, the first résumé opened in a browser asks two questions. `assets/details-lock.js` holds the details encrypted (AES-256-GCM, with a key derived by PBKDF2 from the answers); the right answers open it, and that browser keeps the key so it is not asked again. **Lock again** on the Profile & résumé tab removes it. Until the questions are answered, no résumé, PDF or match notes show; “Not now” closes them. A browser that cannot open the copy can type the details in instead. Anyone who knows or guesses both answers can open the encrypted copy.
- The questions and their answers are in `private/unlock.json`. After changing that file or the details, run `node tools/lock-details.mjs` and then the build.
- Details can also be typed in or imported on the Profile & résumé tab. They are kept in that browser’s storage only; nothing is sent to a server.
- `sh tools/check-private.sh --all` scans every file git would publish for the strings in `private/identifiers.txt`. `sh tools/install-hooks.sh` makes git run that check before each commit on this computer.

## Rebuilding

```bash
python3 tools/validate_tailoring.py
```

checks every tailored version against the honesty rules.

```bash
python3 tools/build_site.py
```

rebuilds `index.html` from `tools/site-layout.json` (which card sits in which list and tier), `tools/site-parts/` (the Profile and Search guide tabs, the styles and the cards added on December 6, 8, 12 and 14), `research/tailored-resumes.json`, `research/commutes.json` (the miles and morning drives from Tinley Park) and `research/posted-dates.json` (when each posting went up). Card ids never change, so statuses and notes saved in a browser stay attached.

```bash
node tools/make-resumes.mjs
```

writes one PDF per job into `private/tailored-resumes/`, using the private details.

```bash
node tools/lock-details.mjs
```

rewrites `assets/details-lock.js`, the encrypted copy of the private details, after they or the questions change. Run the build after it.

## History

The site keeps the 120 original employer cards and 39 original job cards, with 52 additions reviewed on December 4, 2026, 13 added on December 5 and 42 more from a December 5 search of employer career pages and public-sector job boards. On December 5 every job card’s availability was re-checked and every online application was walked through up to submission. On December 6 the active cards were opened again (none had closed), eight more cards were added and Solina’s purchasing coordinator card was rebuilt for its new Bolingbrook requisition, which made 154 job cards.

Later on December 6 the candidate’s résumé was read for the first time. It showed credit and receivables experience where the site had assumed accounts payable, fraud prevention and customer service, so every card was placed again (32 changed list and 28 changed tier), 31 cards were added from a new search for credit, collections and receivables jobs, and a tailored résumé was written for each open card. That makes 185 job cards. The applications for 8 of the new cards were walked through the same day; the other 23 are marked “not walked through yet” on the card.

On December 7 all 172 tailored résumés were audited and graded against their listings, and the candidate confirmed work the résumé does not spell out: customer phone calls, collections on past-due balances, disputes and deductions, posting payments, Spanish with customers, and reconciliation in both jobs. Every version was then revised with the audit’s fixes and those facts: the listing requirements the pages show went from 59% to 89%. [The audit](research/resume-audit-2026-12-07/README.md) has the grades and every change.

Later on December 7 every open card’s posting was opened again in Chrome. Three had closed: AdventHealth’s registration specialist in Bolingbrook, the Village of Bolingbrook’s Community Development secretary and Sequoia General Contracting’s accounting administrator in Aurora. Two Will County Health Department jobs, the bilingual customer service specialist (CHC/047) and the Monee reimbursement specialist (BH/076), were still listed but past their apply-by dates. All five moved to the closed or unconfirmed groups, which now hold 18 cards; the other 167 were still open.

Also on December 7 every place named in a location line was looked up once in Google Maps: 78 places, with four Chicago addresses outside downtown counted on their own and Tinley Park itself shown as “in town”. Each card now shows the straight-line miles from Tinley Park after the place name, and the usual drive when leaving at 7:30 AM on a weekday in a tooltip on that note.

Later the same day the posting dates seen during the December 4–7 research were gathered from the requirements notes, the application walk-throughs, the re-check logs and the openings archive. 106 of the 167 open cards have one: 63 to the day, 24 as a range (LinkedIn’s “2 weeks ago” or Indeed’s “within 7 days”), one as “30+ days” and 18 that only showed a repost. Those cards now carry the New badge or the days-open note; the other 61 open cards show nothing until a date is found.

On December 8 every open card’s posting was opened again; no new openings were searched for. Four had closed: Advocate Health’s accounts payable analyst in Oak Brook, the accounting clerk at Le Méridien Chicago – Oakbrook Center (run by Crescent Hotels), Lithotype’s accounts payable clerk in Bolingbrook and NSI Group’s customer operations specialist. Those four moved to the closed groups, which now hold 22 cards; the other 163 were still open. Three of the four had a posting date, so 103 open cards now show one. Metra’s office services clerk lead posting showed December 8 as its end date, not the December 17 the card had recorded, and the card now says so.

Later on December 8 a new search looked for openings posted since the December 5 and 6 searches: LinkedIn and Indeed in Chrome, and web searches of public-sector job boards, employer career pages and other job boards, whose most promising finds were then read in Chrome. 91 cards were added (15 Strong fit, 34 Stretch, 9 Degree bridge and 33 Near misses), each with a tailored résumé, a requirements entry, a posting date and an application-audit entry marked “not walked”. 16 postings that were read stayed leads, most of them staffing-agency postings that do not name the employer. The [search log](research/search-2026-12-08.md) lists what was searched, every new card and why it sits where it does.

Later still on December 8 the tiers and ranks were set again. They dated from December 6, before the candidate confirmed collections, cash application and the rest of his work on December 7 and before the morning drive times were looked up, and the 91 new cards had each been slotted on its own. 54 of the 196 open cards in Strong fit, Stretch and Degree bridge changed tier (29, 15 and 10); no card changed list. The order inside three Near-miss groups changed, the Bilingual and Public sector tabs were ranked again so that each card follows its main list, and the table of best immediate leads follows the new first tiers. The [rerank log](research/retier-2026-12-08.md) lists every card’s old and new place and the reason for each tier change.

On December 10 every open card’s posting was checked again: 254 in all, by Haiku subagents in one Chrome tab. Four postings were confirmed closed by two places and moved to the closed groups: Digitech’s Cash Posting Specialist, Vizient’s Service Representative, Atkore’s Accounts Payable Specialist and Levata’s Accounts Receivable Specialist. The closed groups now hold 26 cards, and 206 open cards read “Checked December 10, 2026”. Twelve cards that looked closed on the first check were not confirmed by a second source, and 30 were unclear. They stay in their lists, and the [December 10 re-check log](research/availability-recheck-2026-12-10.md) lists them, with the two open cards whose titles differ, for the candidate to review.

On December 12 every open card’s posting was checked again: 250 in all, by eight Haiku subagents working at the same time, each in its own tab of one Chrome window. Eleven postings were confirmed closed by two places and moved to the closed groups: Levata’s Junior Credit Analyst, Oak Street Health’s bilingual Welcome Coordinator, Wintrust’s Fraud Analyst, BMO’s special account management specialist, Pinterest’s Payroll Analyst, Lauterbach & Amen’s Accounts Payable Clerk, the remote receivables jobs at Labcorp and WEX, NWN’s Financial Specialist, Sevita’s AR Collections Associate and Baylor Scott & White’s Credit Balance Specialist. The closed groups now hold 37 cards, and 208 open cards read “Checked December 12, 2026”, five of them through another copy or the employer’s own careers page; Gripple’s and Brennan & Clark’s pages were added to their cards. Fifteen cards that looked closed or gone on the first check were not confirmed, six of them because a newer posting for the same job is live, and 16 were unclear. They stay in their lists, and the [December 12 re-check log](research/availability-recheck-2026-12-12.md) lists them, with the closing dates seen, for the candidate to review.

Later on December 12 a new search looked for openings posted since the December 8 search: LinkedIn, Indeed, public-sector and college job sites, employer career pages and other job boards (Built In Chicago, HiringCafe and others), each searched by its own subagent in its own tab of one Chrome window. The searches began with Sonnet subagents and finished with Haiku subagents, and twelve more Haiku subagents then read the 289 postings and 15 list pages the searches had saved as leads without opening. 326 cards were added, 119 from the searches and 207 from the leads (48 Strong fit, 95 Stretch, 51 Degree bridge and 132 Near misses), each with a tailored résumé, a requirements entry, a posting date and an application-audit entry marked “not walked”. Four copies of jobs already on the site became second links on their cards, and 45 postings that were read stayed off the cards, each with its reason in the openings archive and the search log. The six cards whose jobs had been posted again now point at the newer postings; Stampede Culinary Partners’ AP Specialist moved from Near misses to Stretch when Stampede’s own posting showed the pay; and Vizient’s Service Representative, closed on December 10, moved back to Stretch after Vizient posted it again, so the closed groups now hold 36 cards. The [search log](research/search-2026-12-12.md) lists what was searched, every new card and why it sits where it does.

On December 14 every open card’s posting was checked again: 566 in all, by Haiku subagents working up to seven at a time, each in its own tab of one Chrome window. Seventeen postings were confirmed closed by two places and two Prairie-Hills SD 144 postings had passed their apply-by date; all nineteen moved to the closed groups of their own lists, and no other card moved. The closed groups now hold 55 cards, and 530 open cards read “Checked December 14, 2026”, 17 of them through another copy or the employer’s own careers page. Twelve cards that looked closed or gone on the first check were not confirmed and five were unclear; they stay where they were, and the [December 14 re-check log](research/availability-recheck-2026-12-14.md) lists them, with the closing dates seen, for the candidate to review.

Later on December 14 a new search looked for openings posted since the December 12 search: LinkedIn, Indeed, public-sector, school and college job sites, employer career pages, health-system and bank career sites, other job boards and web searches, plus a reading of the most promising leads earlier searches had saved, each by its own Haiku subagent in its own tab of one Chrome window. 131 cards were added (14 Strong fit, 53 Stretch, 8 Degree bridge and 56 Near misses), each with a tailored résumé, a requirements entry, a posting date and an application-audit entry marked “not walked”. As asked, no card already on the site moved: each new card was slotted in after the card most like it, at the tier the December 8 rules give it, so the cards already listed kept their tiers and their order, and since no card id changed, every Applied checkmark stays on its card. The [search log](research/search-2026-12-14.md) lists what was searched, every new card and why it sits where it does.

## Research archive

- [How the lists changed when the résumé was read](research/retier-2026-12-06.md) lists every card’s old and new place and the reason, and the cards added that day.
- [How the lists were reranked on December 8](research/retier-2026-12-08.md) lists every open card’s old and new place in Strong fit, Stretch and Degree bridge, the reason for each of the 54 tier changes, and what was left as it was.
- [How the tailored résumés are built](research/resume-tailoring-method.md) gives the rules, the allowed and banned wording, the “add if true” statements and the PDF format. The wording itself is in [tailored-resumes.json](research/tailored-resumes.json).
- [Online application audit](research/application-audit.md) walks through the online application for each job card, up to but never including submission: the system used, account and sign-in steps, résumé and cover-letter rules, every screening question that could be seen, required fields, agreements, CAPTCHAs and where each walk-through had to stop. The same records are in [application-audit.json](research/application-audit.json) and [application-audit.csv](research/application-audit.csv), and every job card on the site has an **Online application: questions and résumé** section.
- [Job requirements and résumé research](research/job-requirements.md) covers all 733 job cards. Each entry records qualifications, preferred skills, responsibilities, pay and schedule evidence, sources, the résumé match and the résumé evidence to use.
- [December 5 re-check log](research/availability-recheck-2026-12-05.md) records closed, unconfirmed, reopened and new postings, what was covered, which pages would not load, and the card changes and rank moves that followed the application walk-through.
- [December 6 re-check log](research/availability-recheck-2026-12-06.md) records a second pass over every active card (none newly closed), the Solina Purchasing Coordinator posting that now lists Bolingbrook, the new leads from that day’s searches, and the later search made after the résumé was read.
- [December 7 re-check log](research/availability-recheck-2026-12-07.md) records a third pass over all 172 open cards, the three closed postings and two passed apply-by dates that moved five cards to the closed groups, and the closing dates seen.
- [December 8 search log](research/search-2026-12-08.md) records the LinkedIn, Indeed and web searches for new openings, every card they added with its place and résumé match, the postings kept as leads and the records updated.
- [December 8 re-check log](research/availability-recheck-2026-12-08.md) records a fourth pass over all 167 open cards, the four closed postings that moved to the closed groups, and the closing dates seen, with Metra’s end date corrected to December 8.
- [December 10 re-check log](research/availability-recheck-2026-12-10.md) records a fifth pass over all 254 open cards, the four postings moved to the closed groups, and the 42 cards left for review (12 closed on the first check but not confirmed, 30 unclear), with every card’s result.
- [December 12 re-check log](research/availability-recheck-2026-12-12.md) records a sixth pass over all 250 open cards, the eleven postings moved to the closed groups, the five cards found open through another copy or the employer’s page, the 31 cards left for review (15 closed or gone on the first check but not confirmed, 16 unclear), the closing dates seen and every card’s result.
- [December 12 search log](research/search-2026-12-12.md) records the LinkedIn, Indeed, public-sector, employer and job-board searches for new openings and the second pass that read their unread leads, every card they added with its place and résumé match, the copies linked to existing cards, the postings read but kept off the cards and the records updated.
- [December 14 re-check log](research/availability-recheck-2026-12-14.md) records a seventh pass over all 566 open cards, the nineteen postings moved to the closed groups, the 17 cards found open through another copy or the employer’s page, the 17 cards left for review (12 closed or gone on the first check but not confirmed, 5 unclear), the closing dates seen and every card’s result.
- [December 14 search log](research/search-2026-12-14.md) records the searches for new openings and the reading of saved leads, every card they added with its place and résumé match, the postings read but kept off the cards and the records updated.
- [Openings archive](research/openings-archive.csv) is a spreadsheet of the 4838 listings captured from December 5 to 14, including ones well outside the current filters. The `bucket` column separates `card` (on the site), `lead` (worth a look, mostly not opened), `held` (kept off the cards, or not yet read), `wider` (other roles for a broader search), `out-of-field` and `out-of-area`.
- [Commute figures](research/commutes.json) give, for each of the 147 places named on the cards, the straight-line miles from Tinley Park and, as Google Maps showed them for a 7:30 AM departure on a Wednesday (looked up on December 7 and 8 for December 9, 2026, and on December 12 and 14 for December 16 for the places added those days), the usual drive time and its range, the driving miles and the main roads.
- [Posting dates](research/posted-dates.json) give, for 633 job cards (602 of them open), when the posting went up (to the day, as a range, or as “on or before”), whether it was only a repost, and the page or job board that showed it.
- [Second-pass job screening](research/second-pass-screening.md) records the searches and relevant leads held for eligibility, availability, commute or work terms, from December 4 and 5.
- [Employer watchlist research](research/employer-watchlist.md) records 120 employer-specific search paths and careers sources.
- [Original link review](research/original-link-review.csv) records all 335 original link instances as of December 4. The 310 distinct destinations were opened in one Chrome tab. The final pass found 272 readable landings, 9 closed, inactive or missing pages, 26 verification or access screens, and three pages with no browser-readable text. Search results and company homepages count as readable landings, with posting availability tracked on the job cards. The association PDF was read separately.

The original HTML is preserved in the first commit. Tracker notes and statuses are stored in your browser.
