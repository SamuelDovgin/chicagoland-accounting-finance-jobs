# Availability re-check, December 8, 2026

A fourth pass, the day after the [December 7 re-check](availability-recheck-2026-12-07.md). Every open job card’s posting was reopened in a single Chrome tab. No new openings were searched for, no cards were added and no application was submitted. Four postings had closed, and those four cards moved to the closed groups. The other 163 open cards were still live; one of them, Metra’s office services clerk lead, showed December 8 as its last day.

A posting that loaded on December 8 can close at any time. Confirm with the employer before relying on it.

## Coverage

- **Open job cards:** all 167 cards outside the closed groups had their primary link opened: 115 on employer and public-sector sites or smaller boards, 34 on Indeed and 18 on LinkedIn. A card counted as live when the page showed the role, or a listing for it, with an apply route and no closure wording.
- **Closure evidence:** a card moved only when two places showed the posting closed, or when the only way to apply was gone. When a primary link showed a closed or missing posting, the card’s other links were opened too: Advocate Health’s Workday requisition and the Indeed copy, Crescent Hotels’ UKG application page, and Lithotype’s own careers page. NSI Group’s card had only its LinkedIn link, so one web search found another copy of that posting on Built In Chicago.
- **Cards already in closed groups:** the 18 cards there were not reopened.
- **Searches:** none for new openings. The one web search looked only for a second copy of the NSI Group posting.

## Job card status

| Check | Cards | Result |
| --- | --- | --- |
| Open cards reopened | 167 | 163 still show the role with an apply route. |
| Closed | 4 | Advocate Health, Le Méridien Chicago – Oakbrook Center (Crescent Hotels), Lithotype and NSI Group (below). |
| Last day | 1 | Metra’s posting showed an end date of December 8, the day of the check (below). It stays open. |

## Cards moved to the closed groups

| Role | Card: old place → new group | New badge | What was found |
| --- | --- | --- | --- |
| Advocate Health, Accounts Payable Analyst (Oak Brook) | `stretch-A3`: Stretch A (A16) → Stretch closed | Closed | The careers.advocatehealth.org link for job 24099701 now redirects to a page that says “We couldn’t find that page”. Workday requisition R275981 says the page doesn’t exist, and the Indeed copy linked from the card says the job has expired. |
| Le Méridien Chicago – Oakbrook Center (Crescent Hotels), Accounting Clerk (Oak Brook) | `bridge-S2`: Degree bridge S (S6) → Degree bridge closed | Closed | The Hospitality Online page is titled “Job Expired” and says the position is no longer available. Crescent Hotels’ UKG job page, the card’s application link, says the opportunity is currently not available. |
| Lithotype, Accounts Payable Clerk (Bolingbrook) | `strong-A5`: Degree bridge A (A2) → Degree bridge closed | Closed | Indeed says the job has expired and shows no apply button; Indeed was the only way to apply. Lithotype’s own Career Opportunities page lists no specific opening, only a general invitation to send a résumé. |
| NSI Group, Customer Operations Specialist (remote, near Elmhurst and Glendale Heights) | `near-P5`: Near misses, Details still to read → Near misses closed | Closed | The LinkedIn job header now says “Not currently accepting applications” and shows no Apply button. Built In Chicago’s copy of the posting says it was removed at 12:22 a.m. (CST) on December 8. The card had no other link. |

What changed on the four cards: the badge and its date, a Tier label in place of the list position, a first paragraph in “Posting check and résumé details” with the evidence, the Evidence line where the card has one, and the status word in the card’s search text. Their tailored résumés and application walk-throughs are unchanged. Cards below each moved card in its old group moved up one place. None of the four was in the Bilingual or Public sector views or among the guide’s leads.

`near-P5` is one of the cards added on December 6, which are built from `tools/site-parts/new-cards.json`. Its closure paragraph comes from a new `status_note` field there, which `tools/build_site.py` now places at the top of “Posting check and résumé details”, as on the original cards.

Every other open card’s badge now says “Checked December 8, 2026”, and evidence lines that said “rechecked Dec 7, 2026” now say December 8. The five cards that moved on December 7 were not reopened and keep their December 7 badges.

Three of the four closed cards had a posting date in [posted-dates.json](posted-dates.json). Their entries are kept, but closed cards get no age note, so 103 open cards now show one.

## Dates to watch, as posted on December 8

| Date | Card | Posting |
| --- | --- | --- |
| December 8 | `strong-R2` | Metra, Office Services Clerk Lead: Metra’s Cadient posting showed Date Posted 12/3/2026 and Posting End Date 12/8/2026. The card had said December 17. |
| December 11 | `bridge-N2`, `bridge-N9` | Prairie-Hills SD 144, Anticipated Accounts Payable Specialist (JobID 2884) and Anticipated Payroll Specialist (JobID 2885), both posted December 1 |
| December 11 | `near-R1` | U.S. Bureau of Labor Statistics, Economic Assistant (USAJOBS 893680400, open November 20 to December 11) |
| December 11 | `near-R3` | Village of Oak Park, Account Clerk II: the ILCMA listing expires December 11; the job itself is posted until filled |
| December 12 | `stretch-R6` | Will County Health Department, Interpreter Clerk – Bilingual Spanish (CHC/052), posted December 3, apply by December 12 at 4:30 p.m. |
| December 14 | `stretch-R1` | Illinois Department of Human Services, Office Associate (Chicago) |
| December 14 | `stretch-R3` | Madden Mental Health Center (Illinois Department of Human Services), Office Coordinator (Hines) |
| December 14 | `bridge-R2` | Moraine Valley Community College, Human Resources Assistant (SS00657P): open until filled, with review of applications beginning December 14 |
| December 18 | `stretch-N24` | Fifth Third Bank, CSR/Teller, Orland Park (Workday R74560) |
| December 21 | `near-R6`, `near-R7` | Illinois Veterans’ Home at Manteno, Office Associate and Ward Clerk Office Assistant |
| December 30 | `near-R5` | U.S. Census Bureau, Clerk (Office Automation) (USAJOBS 894347800, open November 30 to December 30) |
| December 31 | `stretch-N26` | Fifth Third Bank, Float CSR/Teller, South Holland (Workday R74706) |
| December 31 | `near-R9`, `near-R10` | Thornton Township HSD 205, Financial Assistant (JobID 8983) and Bursar’s Office Administrative Assistant (JobID 8960) |

Cook County’s Third Party Billing and Follow Up Representative (`stretch-R8`) still shows its closing date as ongoing, and several school and village postings are open until filled. The guide tab’s list of closing dates was brought up to date from this table.

## Notes on the check

- **Metra’s end date.** Metra’s posting (`strong-R2`) loaded with Apply Now, but its end date is December 8, not the December 17 the card had recorded. The card’s work terms and “Why it fits” line, its application notes, its entry in [posted-dates.json](posted-dates.json) and its entry in [job-requirements.md](job-requirements.md) now give December 8. After December 8, treat it as closed unless Metra’s site still takes applications.
- **Ace Hardware.** careers.acehardware.com answered “Access Temporarily Blocked” twice, and the block was not worked around. The card’s Workday application link (REQ-33649) showed Accounts Payable Associate, IL – Oak Brook, posted 26 days ago, with Apply, so `strong-S3` stays open.
- **LinkedIn.** All 18 LinkedIn cards were read for both closure wordings (“No longer accepting applications” and “Not currently accepting applications”) and for the Apply or Easy Apply button in the job’s header. Only NSI Group’s listing had closed.
- **Pages that load postings through scripts or frames.** ADP, iCIMS, Greenhouse, Ashby, Paycor and the Matson Jobvite embed were read from their frames, from the embedded job page itself, or by screenshot. Old Second’s Greenhouse job and AppFolio’s Ashby job were read on the Greenhouse and Ashby pages. ENTACT’s Paycor list was read by screenshot on entact.com and shows the Accounts Payable Clerk in both Naperville and Westmont. Matson’s Jobvite link still redirects to an embed on matson.com, where the posting loaded.
- Nothing was submitted, no account was created, and no listings were added to the openings archive.

## Card-by-card results

In the order the site listed the cards before the move: Strong fit, Stretch jobs, Degree bridge and Near misses, each by tier. Ace Hardware’s card, finished through its Workday link after the careers site blocked the visit, comes last. The notes are what the page showed on December 8; “loads” means the posting page opened with the role and no closure wording.

| Card | Employer | Role | Result | What the page showed |
| --- | --- | --- | --- | --- |
| `strong-B4` | Reliable Safety & Flow | Credit & Collections Specialist | Open | Pinpoint posting: Credit and Collections Specialist, Oak Brook, with Apply Now |
| `strong-N3` | Molex | Collections Analyst – Mexico or Data Centers portfolio | Open | Koch Avature JobDetail 197431: Collections Analyst, Lisle, with Apply now |
| `strong-P1` | Levata | Junior Credit Analyst | Open | Jobvite: Levata Careers, Junior Credit Analyst loads |
| `stretch-N18` | ITW Automotive (SCNA) | Accounts Receivable Specialist | Open | ITW careers: Accounts Receivable Specialist, Richton Park, loads |
| `strong-N1` | H.B. Fuller | Customer Service Agent – Bilingual | Open | H.B. Fuller: Customer Service Agent - Bilingual loads |
| `strong-N18` | Viking Electric | Credit Analyst – Addison | Open | Sonepar: Credit Analyst - Addison loads |
| `strong-B2` | Odyssey Logistics | Credit & Collections Coordinator II | Open | Dayforce: Credit & Collections Coordinator II loads |
| `strong-A2` | NOW Health Group | Credit & Admin Specialist I | Open | Paylocity: Now Foods Credit and Admin Specialist I - 1st Shift loads |
| `strong-N19` | Chicago & Vicinity Laborers’ District Council Benefit Funds | Customer Service Representative – Bilingual | Open | Indeed: Customer Service Representative (Bilingual), Westchester, loads with no expiry notice |
| `strong-N8` | Fitzsimmons Hospital Services | Collections & Accounts Receivable Specialist | Open | Indeed: Collections & Accounts Receivable Specialist, Oak Forest, loads with no expiry notice |
| `strong-A3` | Sourcebooks | Accounts Receivable Specialist | Open | Sourcebooks: Accounts Receivable Specialist loads |
| `strong-R1` | Panduit | Order Management Associate | Open | Panduit Workday: Order Management Associate loads |
| `strong-P4` | The Bolton Group (recruiter for a Bedford Park company) | Credit and Collections Specialist | Open | LinkedIn: Credit and Collections Specialist, The Bolton Group, no closure wording |
| `strong-N4` | Parksite | Credit & Collections Administrator | Open | ADP: Credit & Collections Administrator, Batavia, 15 days ago, Requisition shown |
| `strong-N33` | Matson Logistics | Credit & Collections Representative | Open | Jobvite link redirects to matson.com embed: Credit & Collections Representative, Downers Grove, USD 45000-52000, Apply (screenshot) |
| `strong-N5` | Heritage Crystal Clean | Credit & Collections Specialist | Open | ADP myjobs: 26d Credit & Collections Specialist #5998 Hoffman Estates, Apply |
| `strong-B3` | Amperage Electrical Supply | Credit & Collections Specialist | Open | Indeed: Credit and Collections Specialist, Roselle, loads with no expiry notice |
| `strong-N15` | Lakeshore Recycling Systems | Collections Specialist | Open | Indeed: Specialist Collections, Rosemont, loads with no expiry notice |
| `strong-P3` | O’Hagan Meyer | Accounts Receivable Specialist | Open | LinkedIn: Accounts Receivable Specialist, O’Hagan Meyer, no closure wording |
| `strong-P9` | Sidley Austin LLP | Accounts Receivable Specialist | Open | LinkedIn: Accounts Receivable Specialist, Sidley Austin LLP, no closure wording |
| `strong-P8` | BEARPAW (Romeo & Juliette Inc) | Wholesale Account Coordinator | Open | LinkedIn: Wholesale Account Coordinator, BEARPAW, no closure wording |
| `strong-N13` | The Raymond Corporation | Accounts Receivable Specialist | Open | ADP myjobs (Associated): Accounts Receivable Specialist #AMH-19965 Warrenville, Apply |
| `strong-N12` | AIT Worldwide Logistics | Accounts Receivable Agent | Open | iCIMS: Accounts Receivable Agent, ID 2026-7280, Itasca |
| `strong-S6` | Securitas Technology | Accounts Receivable Coordinator | Open | Indeed: Accounts Receivable Coordinator, Burr Ridge, loads with no expiry notice |
| `strong-N16` | Solina Group | Accounting Assistant – Accounts Receivable | Open | Solina Workday R-950: Accounting Assistant loads |
| `strong-B1` | Fortune Fish & Gourmet | AR Collections Specialist | Open | Indeed: Accounts Receivable Collections Specialist, Bensenville, loads with no expiry notice |
| `stretch-N21` | The Custom Companies | Collections & Reporting Specialist | Open | Custom Companies careers list: Collections & Reporting Specialist, Northlake, Apply Now |
| `strong-S4` | Levata | Fraud Review Specialist | Open | Levata ttcportals: Fraud Review Specialist, Chicago, loads |
| `strong-N28` | Edward Don & Company (Sysco) | Contract Billing Coordinator | Open | Sysco careers: Contract Billing Coordinator loads |
| `strong-N7` | Temperature Equipment Corporation | Sales Order Coordinator | Open | Indeed: Sales Order Coordinator, Tinley Park, loads with no expiry notice |
| `strong-B6` | Smurfit Westrock | Customer Service Representative – Assigned Accounts | Open | Indeed: Customer Service Rep. (Assigned Accts.), New Lenox, loads with no expiry notice |
| `strong-N2` | Reliable Safety & Flow | Customer Care Representative – International | Open | Pinpoint: Customer Care Representative- International, Romeoville, loads |
| `strong-N14` | Levata | Accounts Receivable Specialist | Open | Levata ttcportals: Accounts Receivable Specialist, Chicago, loads |
| `stretch-N1` | Old Second National Bank | NSL Collections Specialist I, II or III – Early Stage | Open | Old Second page embeds Greenhouse job 8225762003: NSL - Collections Specialist I, II, III (Early Stage), Oakbrook Terrace, Apply (read from the embed itself) |
| `stretch-N23` | HARIBO of America | Senior Specialist, Accounts Receivable | Open | HARIBO: Senior Specialist - Accounts Receivable, Rosemont, loads |
| `strong-P2` | CME Group | A/R Specialist | Open | CME Workday: A/R Specialist loads |
| `strong-S5` | G&W Electric | Order Entry Representative | Open | ClearCompany (now apply.clearcompany.com/gwelec): Order Entry Representative, Romeoville, APPLY |
| `strong-P6` | Cintas | Accounts Receivable Collections Representative | Open | LinkedIn: Accounts Receivable Collections Representative, Cintas, no closure wording |
| `strong-P10` | Reveal | Collections Specialist | Open | LinkedIn: Collections Specialist, Reveal, no closure wording |
| `stretch-N19` | Affiliated Customer Service | Billing Coordinator | Open | Indeed: Billing Coordinator, Downers Grove, loads with no expiry notice |
| `strong-N17` | Traffic Tech | Accounts Receivable Representative | Open | LinkedIn: Accounts Receivable Representative, Traffic Tech, no closure wording |
| `strong-P11` | Hub Group | Account Management Specialist | Open | Hub Group Oracle CX job 13011: Account Management Specialist, Oak Brook, Be the first to apply |
| `strong-P12` | Foodservices Brand Group | Customer Service Representative – Retail Accounts | Open | LinkedIn: Customer Service Representative - Retail Accounts, Foodservices Brand Group, no closure wording |
| `strong-A4` | Sonova | Accounts Receivable Specialist | Open | Indeed: Accounts Receivable Specialist, Aurora, loads with no expiry notice |
| `strong-N32` | CBC Specialty Beverage | Accounts Receivable Clerk | Open | Indeed: Accounts Receivable Clerk, Chicago 60612, loads with no expiry notice |
| `strong-N20` | Alpha Baking Company | Accounts Receivable Clerk | Open | UltiPro: Accounts Receivable Clerk, posted October 20, 2026, Apply now |
| `strong-N31` | Gurtler Industries | B2B Customer Service & Order Management Coordinator | Open | Indeed: B2B Customer Service & Order Management Coordinator, South Holland, loads with no expiry notice |
| `strong-N6` | Express Employment · client undisclosed | Bilingual Customer Service & Account Manager | Open | Indeed: Spanish or Arabic Bilingual CSR paying $20/hr. in Mokena, loads with no expiry notice |
| `stretch-N8` | AppFolio | Customer Care Specialist II – Payment Support | Open | AppFolio page embeds Ashby job 3aec1d25; the Ashby page itself shows Customer Care Specialist II - Payment Support |
| `strong-P7` | Inland Express | Accounts Receivable & Accounts Payable Specialist | Open | Indeed: Accounts Receivable & Accounts Payable Specialist, Oakbrook Terrace, loads with no expiry notice |
| `strong-P13` | Uber Freight | Collections Specialist II (Intermodal Transportation) | Open | LinkedIn: Collections Specialist II (Intermodal Transportation), Uber Freight, no closure wording |
| `strong-P5` | Biehl & Biehl | Commercial Collection Representative | Open | Indeed: Commercial Collection Representative, Carol Stream, loads with no expiry notice |
| `strong-N21` | Sonova | Order Entry Representative | Open | Sonova careers: Order Entry Representative, Aurora, loads |
| `strong-N22` | MedGyn Products | Accounts Receivable Clerk | Open | Indeed: Accounts Receivable Clerk, Westmont, loads with no expiry notice |
| `stretch-R1` | Illinois Department of Human Services | Office Associate – Spanish Speaking | Open | State of Illinois jobs2web: OFFICE ASSOCIATE (Chicago 60623) loads, Closing Date 12/14/2026 |
| `stretch-P1` | GATX | Senior Collection Specialist | Open | GATX: Sr Collection Specialist page loads with the description |
| `stretch-R2` | Village of Riverside | Resident Services Representative | Open | Riverside Jobs page lists Resident Services Representative (Full Time), and the Part-Time specialist beside it |
| `strong-A1` | Atkore | Accounts Payable Specialist | Open | UltiPro: Accounts Payable Specialist, posted December 4, 2026, Quick apply |
| `stretch-N5` | Huntington Bank | Customer Experience Banker – Bilingual Spanish | Open | Huntington careers: Customer Experience Banker (Bilingual Spanish)- Bolingbrook, Apply |
| `stretch-N27` | Huntington Bank | Customer Experience Banker – Bilingual Spanish | Open | Huntington Workday R0078050: Customer Experience Banker (Bilingual Spanish)- Chicago (53rd/Pulaski) loads |
| `stretch-S1` | Huntington Bank | Customer Experience Banker – Spanish preferred | Open | Huntington careers: Customer Experience Banker (Bilingual Spanish Preferred)- Romeoville, Apply |
| `strong-N25` | Dentons US LLP | Accounts Payable Clerk | Open | UltiPro: Accounts Payable Clerk, posted November 13, 2026, Quick apply |
| `stretch-S4` | Solina | Purchasing Coordinator (R-1007) | Open | Solina Workday R-1007: Purchasing Coordinator - onsite, Eastvale and Bolingbrook, Apply |
| `stretch-P2` | Cozzini Bros. | Senior AR Analyst | Open | Indeed: Senior AR Analyst, Chicago 60631, loads with no expiry notice |
| `stretch-P3` | AAR | Credit Analyst | Open | AAR Taleo: Job Description - Credit Analyst (18710) loads |
| `stretch-P7` | Express 4X4 Truck Rental (Sasser) | Senior Accounts Receivable Specialist | Open | LinkedIn: Senior Accounts Receivable and Collections Specialist, Express 4X4, no closure wording |
| `stretch-S3` | Wintrust | Fraud Analyst | Open | Wintrust Workday 262190: Fraud Analyst loads |
| `strong-N9` | Henricksen | Accounts Payable Specialist | Open | Paylocity: Henricksen & Co, Accounts Payable Specialist loads |
| `strong-R2` | Metra | Office Services Clerk Lead | Open, ends December 8 | Metra Cadient posting loads with Apply Now: Date Posted 12/3/2026, Posting End Date 12/8/2026 |
| `strong-N24` | BEAR Construction | Accounts Payable Specialist | Open | BEAR Construction careers page lists Accounts Payable Specialist |
| `strong-N27` | Reliable Safety & Flow | Accounts Payable Specialist | Open | Pinpoint: Accounts Payable Specialist, Oak Brook, loads |
| `strong-B5` | Chervon North America | AP Specialist | Open | Indeed: AP Specialist, Naperville, loads with no expiry notice |
| `stretch-N15` | Damotech | Bilingual Logistics Coordinator | Open | Indeed: Bilingual Logistics Coordinator, Naperville, loads with no expiry notice |
| `stretch-R3` | Madden Mental Health Center (Illinois Department of Human Services) | Office Coordinator | Open | State of Illinois jobs2web: OFFICE COORDINATOR (Hines) loads, Closing Date 12/14/2026 |
| `stretch-R5` | Magid Glove & Safety | Distributor Sales Representative | Open | Magid careers (UKG): Distributor Sales Representative, Romeoville, $26.56-$34.06/hr, Apply |
| `stretch-R4` | First Chicago Insurance | Auto Claims Adjuster Trainee | Open | ApplicantPro: Auto Claims Adjuster Trainee - Bedford Park loads |
| `stretch-N13` | Elevate | Bilingual Program Support Associate | Open | LinkedIn: Bilingual Program Support Associate, Elevate, no closure wording |
| `stretch-A3` | Advocate Health | Accounts Payable Analyst | Closed, moved | careers.advocatehealth.org job 24099701 now redirects to a job-not-found page ("We couldn’t find that page"); Workday requisition R275981 says "The page you are looking for doesn’t exist."; the Indeed copy linked from the card says "This job has expired on Indeed" |
| `stretch-N2` | Savista | Eligibility Specialist I – Bilingual Spanish | Open | Indeed: Eligibility Specialist 1 (Bilingual Spanish Required), Olympia Fields, loads with no expiry notice |
| `stretch-N10` | United Airlines | Analyst – Fraud Operations | Open | HiringCafe: Analyst - Fraud Operations (Remote), United Airlines, posted 3w ago, listed |
| `stretch-N14` | Wintrust Wealth Management | Trust Associate I | Open | Wintrust Workday 262066-1: Trust Associate I loads |
| `stretch-N3` | Oak Street Health · CVS Health | Welcome Coordinator – Bilingual Spanish Required | Open | CVS Health careers R1111347: Welcome Coordinator - Bilingual Spanish Required loads |
| `stretch-N7` | Athletico | Spanish Speaking Front Office Coordinator | Open | iCIMS: Spanish Speaking Front Office Coordinator, Melrose Park, Post Date 11/23 |
| `near-R29` | Old National Bank | Digital Consumer Lending Specialist | Open | iCIMS: Digital Consumer Lending Spec, Chanhassen MN or Tinley Park IL, loads |
| `stretch-S5` | Oncourse Home Solutions | Contact Center Customer & Sales Representative | Open | Indeed: Sales & Customer Service Representative - Contact Center, loads with no expiry notice |
| `stretch-P8` | Ozinga | Inside Sales Representative | Open | Ozinga careers: Inside Sales Representative, Mokena, $54,400-68,000, loads |
| `stretch-P9` | Republic Bank of Chicago | Loan Operations Team 3 | Open | LinkedIn: Loan Operations Team 3, Republic Bank of Chicago, no closure wording |
| `stretch-P5` | JPMorganChase | Loan Origination Specialist III | Open | Indeed: Loan Origination Specialist III (LSLO03), Chicago 60603, loads with no expiry notice |
| `stretch-R8` | Cook County Health | Third Party Billing and Follow Up Representative | Open | Cook County Taleo 00139001: Third Party Billing and Follow Up Representative loads, Closing Date: Ongoing |
| `stretch-P4` | Edward Don & Company (Sysco) | Credit Supervisor | Open | Sysco careers: Credit Supervisor loads |
| `stretch-P10` | Randa Apparel & Accessories | Associate Account Executive | Open | LinkedIn: Associate Account Executive, Randa Apparel & Accessories, no closure wording |
| `stretch-P11` | Glanbia | Customer Service Coordinator | Open | LinkedIn: Customer Service Coordinator, Glanbia, no closure wording |
| `stretch-R9` | Illinois Attorney General | Administrative Clerk 26-35 | Open | GovernmentJobs 5506418: Administrative Clerk 26-35, Chicago, loads |
| `stretch-N4` | PNC | Bilingual Spanish Teller | Open | PNC careers R241615: Bilingual Spanish Teller, Crest Hill, loads |
| `stretch-N24` | Fifth Third Bank | CSR/Teller – Orland Park – FT | Open | Fifth Third Workday R74560: CSR/Teller - Orland Park - FT, End Date December 18, 2026 |
| `stretch-N25` | Old National Bank | Client Service Representative | Open | iCIMS: Client Service Representative, Tinley Park, loads |
| `stretch-N26` | Fifth Third Bank | Float CSR/Teller – South Holland – Full-Time | Open | Fifth Third Workday R74706: Float CSR/Teller - South Holland, End Date December 31, 2026 |
| `stretch-R6` | Will County Health Department | Interpreter Clerk – Bilingual Spanish (CHC/052) | Open | Will County Health: Interpreter Clerk-Bilingual in Spanish CHC/052 page loads: posted 12/3/26, apply by 12/12/26 by 4:30 pm |
| `stretch-A5` | CorVel | Workers’ Compensation Claims Specialist | Open | UltiPro: WC Claims Specialist, posted November 16, 2026, Apply now |
| `strong-N26` | Independence Pet Group | Accounts Payable Specialist | Open | Independence Pet Group Workday JR103210: Accounts Payable Specialist loads |
| `stretch-N11` | Reverb | Trust & Safety Intelligence Analyst | Open | Rippling: Trust & Safety Intelligence Analyst loads |
| `near-R19` | Diocese of Joliet | Bilingual Office Administrator to the Bishop | Open | Diocese of Joliet opportunities page lists the Crest Hill Bilingual Office Administrator |
| `stretch-N12` | Byram Healthcare | Collections Associate | Open | Indeed: Collections Associate, Downers Grove, loads with no expiry notice |
| `stretch-N17` | RB Global · IAA | Buyer Care Specialist I | Open | RB Global careers 11425: Buyer Care Specialist I, Westchester, $18/hour, Apply |
| `stretch-P6` | Midland Federal Savings & Loan | Commercial Loan Booking Specialist | Open | Indeed: Commercial Loan Booking Specialist, Bridgeview, loads with no expiry notice |
| `stretch-P13` | Marquette Bank | Loan Documentation Specialist | Open | ADP: Loan Documentation Specialist, Orland Park, 6 days ago, Requisition ID 2271, Apply |
| `stretch-N9` | Ramp | Fraud Operations Specialist | Open | Ashby: Fraud Operations Specialist @ Ramp loads |
| `stretch-P12` | Adyen | Collections Analyst | Open | LinkedIn: Collections Analyst, Adyen, no closure wording |
| `stretch-A1` | Wintrust | Default Loan Servicing Specialist | Open | Wintrust Workday 262046: Default Loan Servicing Specialist loads |
| `near-R24` | First Chicago Insurance | Total Loss Claims Specialist | Open | ApplicantPro: Total Loss Claims Specialist - Bedford Park loads |
| `near-R22` | Illinois Attorney General | Legal Secretary 26-44 | Open | GovernmentJobs 5535854: Legal Secretary 26-44, Chicago, loads with Apply |
| `stretch-A4` | First Chicago Insurance | Entry-level Claims Call Center Specialist | Open | ApplicantPro: Entry-level Claims Call Center Specialist - Bedford Park loads |
| `bridge-N2` | Prairie-Hills Elementary School District 144 | Anticipated Accounts Payable Specialist | Open | AppliTrack (Prairie-Hills SD 144): openings as of 12/8/2026 show Anticipated Accounts Payable Specialist, JobID 2884, posted 12/1/2026, closing 12/11/2026 |
| `strong-S2` | Revere Electric Supply | Accounts Payable Associate | Open | ZipRecruiter: Accounts Payable Associate, Revere Electric Supply, Mokena, Quick Apply |
| `bridge-S1` | Homewood-Flossmoor HSD 233 | Payroll and Bookkeeping Assistant | Open | AppliTrack (Homewood-Flossmoor HSD 233) search lists Payroll and Bookkeeping Assistant |
| `strong-N30` | Castle Automotive Group | Accounting Clerk | Open | Hireology: Accounting Clerk, Oakbrook Terrace, Castle Automotive Group loads |
| `bridge-N3` | Lauterbach & Amen | Accounts Payable Clerk | Open | ApplicantStack: Accounts Payable Clerk - Lauterbach & Amen loads |
| `bridge-S2` | Le Méridien / Crescent Hotels | Accounting Clerk | Closed, moved | Hospitality Online page is titled "Job Expired" and says "Sorry, this position is no longer available." for Accounting Clerk - Le Méridien Chicago - Oakbrook Center; Crescent Hotels’ UKG job page (the card’s application link) says "This opportunity is currently not available." |
| `bridge-R2` | Moraine Valley Community College | Human Resources Assistant | Open | Moraine Valley portal posting SS00657P: Human Resources Assistant, opened 12/01/2026, open until filled, review begins 12/14/2026 |
| `strong-A6` | ENTACT | Accounts Payable Clerk | Open | ENTACT careers page’s Paycor list shows Accounts Payable Clerk in Naperville and in Westmont (screenshot) |
| `strong-A5` | Lithotype | Accounts Payable Clerk | Closed, moved | The card’s Indeed posting (Accounts Payable, Lithotype, Bolingbrook 60440, $22-$26 an hour) says "This job has expired on Indeed" and has no apply button; it was the only application route, and Lithotype’s own Career Opportunities page lists no specific opening, only a general invitation to send a résumé |
| `bridge-N1` | DuPage Overhead Garage Doors | Accounts Payable / Accounts Receivable Specialist | Open | Indeed: Accounts Payable/Accounts Receivable Specialist, Woodridge, loads with no expiry notice |
| `bridge-A2` | Chicagoland Equipment & Supply | AP/AR Specialist | Open | Paylocity: Chicagoland Equipment & Supply, Accounts Payable & Receivable Specialist loads |
| `bridge-A1` | Berwyn North SD 98 | Accounts Payable Generalist | Open | AppliTrack (Berwyn North SD 98): openings as of 12/8/2026 show Accounts Payable Generalist, JobID 1085, posted 8/25/2026 |
| `strong-N11` | Shamrock Labels | Accounting Clerk | Open | Indeed: Accounting Clerk, Oak Brook, loads with no expiry notice |
| `stretch-N20` | Guardian Equipment | Accounting Specialist | Open | Indeed: Accounting Specialist, Chicago 60642, loads with no expiry notice |
| `bridge-N4` | FLX Fabrication | Accounting Assistant | Open | Indeed: Accounting Assistant, Chicago 60609, loads with no expiry notice |
| `strong-N29` | Saddle Creek Logistics Services | Accounting Clerk | Open | Saddle Creek Workday R29168-1: Accounting Clerk (Mon.-Fri. 7A-3:30P) loads |
| `strong-N10` | Milton Industries | Accounts Payable Clerk | Open | Paylocity: Milton Industries, Accounts Payable Clerk loads |
| `bridge-N9` | Prairie-Hills Elementary School District 144 | Anticipated Payroll Specialist | Open | AppliTrack (Prairie-Hills SD 144): openings as of 12/8/2026 show Anticipated Payroll Specialist, JobID 2885, posted 12/1/2026, closing 12/11/2026 |
| `bridge-R1` | Pace Suburban Bus | Administrative Secretary Payroll | Open | Pace Oracle CX job 323: Administrative Secretary Payroll, Bridgeview, loads |
| `bridge-N5` | Henricksen | Purchasing Coordinator | Open | Paylocity: Henricksen & Co, Purchasing Coordinator loads |
| `bridge-N7` | Oncourse Home Solutions | Specialist, Accounts Payable Compliance | Open | UKG: Specialist, Accounts Payable Compliance, Naperville, posted November 25, 2026, Apply now |
| `bridge-A3` | 41 North Contractors | Accounting Clerk | Open | Paylocity: 41 North Contractors, Accounting Clerk loads |
| `near-R28` | Hendrickson | Purchasing Process Coordinator | Open | ADP myjobs (Hendrickson): Purchasing Process Coordinator #26-1381, Woodridge, Apply |
| `near-R23` | Illinois Attorney General | Accountant, Charitable Trust 26-26 | Open | GovernmentJobs 5412224: Accountant, Charitable Trust, Chicago, #26-26 loads |
| `bridge-N8` | Lumity | Accounting and Operations Assistant | Open | Indeed: Accounting and Operations Assistant, Chicago 60605, loads with no expiry notice |
| `bridge-N6` | City of East Chicago | HR/Payroll Coordinator | Open | Indeed: HR/Payroll Coordinator, East Chicago IN, loads with no expiry notice |
| `bridge-N10` | First Chicago Insurance | Direct Bill Assistant | Open | ApplicantPro: Direct Bill Assistant - Bedford Park loads |
| `bridge-A4` | Apex | Accounting Intern | Open | Indeed: Accounting Intern, Oak Brook, loads with no expiry notice |
| `near-P4` | Carhartt | Account Service Rep II | Open | LinkedIn: Account Service Rep II, Carhartt, no closure wording |
| `near-P5` | NSI Group | Customer Operations Specialist | Closed, moved | LinkedIn job header (Glendale Heights, reposted 1 week ago, responses managed off LinkedIn) now says "Not currently accepting applications" and shows no Apply button; the card has no other link; Built In Chicago’s copy of the posting says "Sorry, this job was removed at 12:22 a.m. (CST) on Tuesday, Dec 08, 2026" |
| `near-R14` | Rich Township HSD 227 | Secretary / Food Service Bookkeeper | Open | AppliTrack Rich 227 (openings as of 12/8/2026): Secretary/Food Service Bookkeeper JobID 4701, posted 10/28, Until Filled |
| `near-R15` | Rich Township HSD 227 | Administrative Assistant to the Assistant Superintendent of Business and Operations | Open | AppliTrack Rich 227: Administrative Assistant to The Assistant Superintendent of Business and Operations JobID 4700 listed |
| `near-R16` | Bremen HSD 228 | Dean’s Secretary | Open | AppliTrack Bremen 228 (openings as of 12/8/2026) lists Dean Secretary |
| `near-R18` | Joliet Township HSD 204 | Office Professional I – Registrar, Spanish Speaking Preferred | Open | AppliTrack JTHS 204 (openings as of 12/8/2026) lists both Office Professional I: Principals Office Registrar postings (one anticipated) |
| `near-R27` | Best Home Healthcare Network | Home Health Biller | Open | AppOne: Home Health Biller, Best Home Healthcare Network, loads |
| `near-R17` | Bremen HSD 228 | Attendance Secretary | Open | AppliTrack Bremen 228 lists Attendance Secretary |
| `near-R20` | Central Credit Union of Illinois | Member Care Representative | Open | Orland Park Chamber job board: Member Care Representative by Central Credit Union of Illinois, 11/6/2026, loads |
| `near-R1` | U.S. Bureau of Labor Statistics | Economic Assistant (Spanish) | Open | USAJOBS 893680400: Economic Assistant, open 11/20/2026 to 12/11/2026, Accepting applications, Apply |
| `near-R2` | Panduit | Payroll Associate 2 | Open | Panduit Workday R-30522: Payroll Associate 2 loads |
| `near-R3` | Village of Oak Park | Account Clerk II | Open | ILCMA: Village of Oak Park, Account Clerk II, posted November 10, listing expires December 11, 2026; the job is posted until filled |
| `near-R4` | Village of Lemont | Finance Customer Service Representative | Open | Village of Lemont Employment Opportunities lists Part-Time Finance Customer Service Representative, Open Until Filled, $23.00/hour + DOQ |
| `near-R5` | U.S. Census Bureau | Clerk (Office Automation) | Open | USAJOBS 894347800: Clerk(OA), U.S. Census Bureau Chicago Regional Office (Oswego), open 11/30/2026 to 12/30/2026, Accepting applications |
| `near-R6` | Illinois Veterans’ Home at Manteno | Office Associate | Open | State of Illinois jobs2web: IVH-M OFFICE ASSOCIATE loads, Closing Date 12/21/2026 |
| `near-R7` | Illinois Veterans’ Home at Manteno | Ward Clerk Office Assistant | Open | State of Illinois jobs2web: IVH-M WARD CLERK OFFICE ASSISTANT loads, Closing Date 12/21/2026 |
| `near-R8` | NuMark Credit Union | Universal Service Representative | Open | ApplicantPro: Universal Service Representative - Warrenville, NuMark Credit Union, loads |
| `near-P2` | Van Drunen Farms | Specialist, Collections (Accounts Receivable & Collections) | Open | Indeed: Specialist, Collections, Momence, loads with no expiry notice |
| `near-P3` | Mindr (Intoxalock) | Bilingual Collections Associate – Remote | Open | LinkedIn: Bilingual Collections Associate - Remote, Mindr, no closure wording |
| `near-R9` | Thornton Township HSD 205 | Financial Assistant | Open | AppliTrack Thornton 205 (openings as of 12/8/2026): Administrative Assistant- Financial Assistant JobID 8983, posted 11/19, closing 12/31/2026 |
| `near-R10` | Thornton Township HSD 205 | Administrative Assistant, Bursar’s Office | Open | AppliTrack Thornton 205: Administrative Assistant - Bursars Office JobID 8960, posted 10/27, closing 12/31/2026 |
| `near-R11` | Consolidated HSD 230 | Deans’ Specialist | Open | Skyward D230: DEANS’ SPECIALIST posting 666, Stagg HS, posted 11/25/2026, Deadline Until Filled |
| `near-R12` | Orland SD 135 | Office Assistant | Open | Red Rover OSD135 opening 162680: Office Assistant 2026-27, $19.00 per hour, posted 11/16/2026, APPLY NOW |
| `near-P1` | JPMorganChase | Transactions Specialist II – Receivable Operations | Open | Indeed: Transactions Specialist II - Receivable Operations, Chicago 60603, loads with no expiry notice |
| `near-R13` | Village of South Holland | Police Records Clerk | Open | South Holland: SHPD - Records Clerk page loads and is still in the Employment Opportunities menu |
| `near-R26` | Pace Suburban Bus | Inventory Controller | Open | Pace Oracle CX job 328: Inventory Controller, Markham, loads |
| `strong-S3` | Ace Hardware | Accounts Payable Associate (REQ-33649) | Open | careers.acehardware.com answered "Access Temporarily Blocked" twice; the card’s Workday application link (REQ-33649) shows Accounts Payable Associate, IL - Oak Brook, posted 26 days ago, Apply |
