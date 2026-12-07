# Availability re-check, December 7, 2026

A third pass, the day after the [December 6 re-check](availability-recheck-2026-12-06.md). Every open job card’s posting was reopened in a single Chrome tab. No new openings were searched for this time, and no application was submitted. Three postings had closed and two were past their apply-by dates; those five cards moved to the closed or unconfirmed groups. The other 167 open cards were still live.

A posting that loaded on December 7 can close at any time. Confirm with the employer before relying on it.

## Coverage

- **Open job cards:** all 172 cards outside the closed groups had their primary link opened: 119 on employer and public-sector sites or smaller boards, 35 on Indeed and 18 on LinkedIn. A card counted as live when the page showed the role, or a listing for it, with an apply route and no closure wording. Pages that load postings through scripts or frames (ADP, iCIMS, Paycor, Greenhouse and the Matson Jobvite embed) were read from their frames or by screenshot.
- **Closure evidence:** when a primary link showed a closed or missing posting, the card’s other links or another copy of the posting were opened too: AdventHealth’s Workday requisition and LinkedIn listing, Bolingbrook’s OpenGov application form, and a Glassdoor copy of the Sequoia posting.
- **Cards already in closed groups:** the 13 cards there were not reopened. All 13 were still closed or unconfirmed on December 6.
- **Searches:** none. New openings were not searched for on December 7.

## Job card status

| Check | Cards | Result |
| --- | --- | --- |
| Open cards reopened | 172 | 167 still show the role with an apply route. |
| Closed | 3 | AdventHealth, the Village of Bolingbrook and Sequoia General Contracting (below). |
| Apply-by date passed | 2 | Two Will County Health Department jobs that the department still lists (below). |

## Cards moved to closed or unconfirmed

| Role | Card: old place → new group | New badge | What was found |
| --- | --- | --- | --- |
| AdventHealth, Registration Specialist (Bolingbrook) | `stretch-N6`: Stretch A → Stretch closed | Closed | The jobs.adventhealth.com link now redirects to a “Page Not Found” page, and Workday says requisition R-0415365 doesn’t exist. The LinkedIn listing, reposted four days earlier, says it is not currently accepting applications. |
| Village of Bolingbrook, Secretary (Level I), Community Development | `bridge-R3`: Degree bridge A → Degree bridge closed; Public sector A → Public sector closed | Closed | The Village’s Munis Employment Opportunities page lists three openings (Assistant Director of Finance, Police Officer – Entry Level and Code Enforcement Officer) and no secretary. The OpenGov application form (record type 6708) returns “404 Not found”. |
| Sequoia General Contracting, Accounting Administrator (Aurora) | `stretch-N22`: Degree bridge B → Degree bridge closed | Closed | Indeed says the job has expired. Glassdoor’s copy of the same posting, dated December 1, says it is no longer available for applications. The card had no other link. |
| Will County Health Department, Customer Service Specialist – Bilingual Spanish (CHC/047), Joliet | `strong-R3`: Strong fit A → Strong fit closed; Bilingual A and Public sector A → their closed groups | Verify availability | The posting says to apply by October 18, 2026 at 4:30 p.m. (it was posted October 9), but the department’s jobs page still lists it among 11 openings. |
| Will County Health Department, Reimbursement Specialist (BH/076), Monee | `stretch-R7`: Stretch B → Stretch closed; Bilingual B and Public sector B → their closed groups | Verify availability | The posting says to apply by November 30, 2026 at 4:30 p.m. (it was posted November 20), and the jobs page still lists it. |

The two Will County postings are past their apply-by dates but still listed, so they carry the “Verify availability” badge the site uses for other unconfirmed postings, and each card says to ask the Health Department whether it still takes applications. If it does, move `strong-R3` back to `strong-A` and `stretch-R7` back to `stretch-B` (and their Bilingual and Public sector views) in `tools/site-layout.json`, restore the badge, and rebuild.

What changed on the five cards: the badge and its date, a Tier label in place of the list position, a first paragraph in “Posting check and résumé details” with the evidence, and the status word in the card’s search text. Their tailored résumés and application walk-throughs are unchanged. Cards below each moved card in its old group moved up one place. Every other open card’s badge now says “Checked December 7, 2026”.

## Dates to watch, as posted on December 7

| Date | Card | Posting |
| --- | --- | --- |
| December 11 | `bridge-N2`, `bridge-N9` | Prairie-Hills SD 144, Anticipated Accounts Payable Specialist and Anticipated Payroll Specialist |
| December 11 | `near-R1` | U.S. Bureau of Labor Statistics, Economic Assistant (USAJOBS, open November 20 to December 11) |
| December 11 | `near-R3` | Village of Oak Park, Account Clerk II: the ILCMA listing expires December 11; the job itself is posted until filled |
| December 12 | `stretch-R6` | Will County Health Department, Interpreter Clerk – Bilingual Spanish (CHC/052), apply by December 12 |
| December 14 | `stretch-R1` | Illinois Department of Human Services, Office Associate (requisition 60386) |
| December 14 | `stretch-R3` | Madden Mental Health Center (Illinois Department of Human Services), Office Coordinator (requisition 59196) |
| December 17 | `strong-R2` | Metra, Office Services Clerk Lead (date from the card; the posting loaded on December 7) |
| December 18 | `stretch-N24` | Fifth Third Bank, CSR/Teller, Orland Park |
| December 21 | `near-R6`, `near-R7` | Illinois Veterans’ Home at Manteno, Office Associate and Ward Clerk Office Assistant |
| December 30 | `near-R5` | U.S. Census Bureau, Clerk (Office Automation) (USAJOBS, open November 30 to December 30) |
| December 31 | `stretch-N26` | Fifth Third Bank, Float CSR/Teller, South Holland |
| December 31 | `near-R9`, `near-R10` | Thornton Township HSD 205, Financial Assistant and Bursar’s Office Administrative Assistant |

Cook County’s Third Party Billing and Follow Up Representative (`stretch-R8`) shows its closing date as ongoing, and several school and village postings are open until filled. The guide tab’s list of closing dates was brought up to date from this table.

## Notes on the check

- LinkedIn uses two wordings for a closed job. The first LinkedIn pass looked only for “No longer accepting applications”; AdventHealth’s listing used “Not currently accepting applications”. All 18 LinkedIn cards were then read again for both wordings and for the Apply or Easy Apply button in the job’s header, and all 18 were open.
- ADP job pages draw their text where the page reader cannot reach it, so they were read by screenshot. iCIMS postings sit in a same-site frame that was read directly; Greenhouse, Paycor and the Matson Jobvite embed are cross-site frames and were read by screenshot.
- Matson’s Jobvite link now redirects to an embed on matson.com, where the posting loaded.
- The browser’s output filter hides query strings, so pages were identified by host and path.
- Nothing was submitted and no account was created.

## Seen along the way, not carded

- The Village of Riverside also lists a Resident Services Specialist (Part-Time), posted December 4, beside the full-time posting on `stretch-R2`.
- The Village of Bolingbrook’s current openings are an Assistant Director of Finance, an entry-level Police Officer and a full-time Code Enforcement Officer.
- ENTACT lists its Accounts Payable Clerk in both Westmont and Naperville, matching `strong-A6`, and Joliet Township High School’s two registrar postings (JobIDs 4960 and 4988) are both on `near-R18`.

The Riverside and Bolingbrook listings were added to the [openings archive](openings-archive.csv) as four rows dated 2026-12-07.

## Card-by-card results

In the order checked: employer, public-sector and smaller board sites first, then Indeed, then LinkedIn. The notes are what the page showed on December 7; “loads” means the posting page opened with the role and no closure wording.

| Card | Employer | Role | Result | What the page showed |
| --- | --- | --- | --- | --- |
| `strong-B4` | Reliable Safety & Flow | Credit & Collections Specialist | Open | Pinpoint page shows Credit and Collections Specialist, Oak Brook, apply |
| `strong-N3` | Molex | Collections Analyst – Mexico or Data Centers portfolio | Open | Koch Avature JobDetail 197431 Collections Analyst loads with apply |
| `strong-P1` | Levata | Junior Credit Analyst | Open | Jobvite Levata Junior Credit Analyst loads |
| `stretch-N18` | ITW Automotive (SCNA) | Accounts Receivable Specialist | Open | ITW AR Specialist, Richton Park, loads |
| `strong-N1` | H.B. Fuller | Customer Service Agent – Bilingual | Open | H.B. Fuller Customer Service Agent - Bilingual loads |
| `strong-N18` | Viking Electric | Credit Analyst – Addison | Open | Sonepar Credit Analyst - Addison loads |
| `strong-B2` | Odyssey Logistics | Credit & Collections Coordinator II | Open | Dayforce Credit & Collections Coordinator II loads |
| `strong-A2` | NOW Health Group | Credit & Admin Specialist I | Open | Paylocity Now Foods Credit and Admin Specialist I - 1st Shift loads |
| `strong-A3` | Sourcebooks | Accounts Receivable Specialist | Open | Sourcebooks AR Specialist loads |
| `strong-R1` | Panduit | Order Management Associate | Open | Panduit Workday Order Management Associate loads |
| `strong-N4` | Parksite | Credit & Collections Administrator | Open | ADP: Credit & Collections Administrator, Batavia, 14 days ago, Req 2793, Apply, $50-60k |
| `strong-N33` | Matson Logistics | Credit & Collections Representative | Open | Jobvite link redirects to matson.com embed: Credit & Collections Representative, Downers Grove, USD 45000-52000, Apply (screenshot) |
| `strong-N5` | Heritage Crystal Clean | Credit & Collections Specialist | Open | ADP myjobs: 25d Credit & Collections Specialist #5998 Hoffman Estates, Apply |
| `strong-N13` | The Raymond Corporation | Accounts Receivable Specialist | Open | ADP myjobs (Associated): Accounts Receivable Specialist #AMH-19965 Warrenville, Apply, $24/hr (screenshot; text in shadow DOM) |
| `strong-N12` | AIT Worldwide Logistics | Accounts Receivable Agent | Open | iCIMS: Accounts Receivable Agent, ID 2026-7280, Apply for this job online (screenshot) |
| `strong-N16` | Solina Group | Accounting Assistant – Accounts Receivable | Open | Solina Workday R-950 Accounting Assistant loads |
| `stretch-N21` | The Custom Companies | Collections & Reporting Specialist | Open | Custom Companies list: Collections & Reporting Specialist, Northlake, Apply Now |
| `strong-S4` | Levata | Fraud Review Specialist | Open | Levata ttcportals Fraud Review Specialist, Chicago, loads |
| `strong-N28` | Edward Don & Company (Sysco) | Contract Billing Coordinator | Open | Sysco careers: Contract Billing Coordinator at SYSCO loads |
| `strong-N2` | Reliable Safety & Flow | Customer Care Representative – International | Open | Pinpoint: Customer Care Representative- International, Romeoville |
| `strong-R3` | Will County Health Department | Customer Service Specialist – Bilingual Spanish (CHC/047) | Apply-by date passed, moved | Will County Health CHC/047 page says APPLY BY 10/18/26 by 4:30 PM, posted 10/9/26; still listed on willcountyhealth.org/jobs (11 listings) |
| `strong-N14` | Levata | Accounts Receivable Specialist | Open | Levata ttcportals Accounts Receivable Specialist, Chicago, loads |
| `stretch-R7` | Will County Health Department | Reimbursement Specialist (BH/076) | Apply-by date passed, moved | Will County Health BH/076 page says APPLY BY 11/30/26 by 4:30 pm, posted 11/20/26; still listed on jobs page |
| `stretch-R6` | Will County Health Department | Interpreter Clerk – Bilingual Spanish (CHC/052) | Open | Will County Health CHC/052 APPLY BY 12/12/26, posted 12/3/26; listed on jobs page |
| `stretch-N1` | Old Second National Bank | NSL Collections Specialist I, II or III – Early Stage | Open | Old Second current-opportunities gh_jid=8225762003: Greenhouse embed shows Collections Specialist I/II/III pay and live application form (screenshot) |
| `stretch-N23` | HARIBO of America | Senior Specialist, Accounts Receivable | Open | HARIBO Senior Specialist - Accounts Receivable / Rosemont loads |
| `strong-P2` | CME Group | A/R Specialist | Open | CME Workday A/R Specialist loads |
| `strong-S5` | G&W Electric | Order Entry Representative | Open | ClearCompany Order Entry Representative, Romeoville, APPLY |
| `strong-P11` | Hub Group | Account Management Specialist | Open | Hub Group Oracle job 13011 Account Management Specialist, Oak Brook, BE THE FIRST TO APPLY |
| `strong-N20` | Alpha Baking Company | Accounts Receivable Clerk | Open | UltiPro Alpha Baking Accounts Receivable Clerk loads |
| `stretch-N8` | AppFolio | Customer Care Specialist II – Payment Support | Open | Ashby (direct): Customer Care Specialist II - Payment Support @ AppFolio |
| `strong-N21` | Sonova | Order Entry Representative | Open | Sonova Order Entry Representative, Aurora, loads |
| `stretch-R1` | Illinois Department of Human Services | Office Associate – Spanish Speaking | Open | IDHS Office Associate, Req 60386, opening 12/01/2026, closing 12/14/2026 |
| `stretch-P1` | GATX | Senior Collection Specialist | Open | GATX Sr Collection Specialist page loads with apply |
| `stretch-R2` | Village of Riverside | Resident Services Representative | Open | Riverside Jobs.aspx: Resident Services Representative (Full Time), posted Nov 30, Open Until Filled. (Also listed: Resident Services Specialist (Part-Time), posted Dec 4, not a card) |
| `strong-A1` | Atkore | Accounts Payable Specialist | Open | UltiPro Atkore Accounts Payable Specialist, posted on December 4, 2026, Quick apply |
| `stretch-N5` | Huntington Bank | Customer Experience Banker – Bilingual Spanish | Open | Huntington careers: CX Banker (Bilingual Spanish)- Bolingbrook loads |
| `stretch-N27` | Huntington Bank | Customer Experience Banker – Bilingual Spanish | Open | Huntington Workday: CX Banker (Bilingual Spanish)- Chicago (53rd/Pulaski) loads |
| `stretch-S1` | Huntington Bank | Customer Experience Banker – Spanish preferred | Open | Huntington careers: CX Banker (Bilingual Spanish Preferred)- Romeoville loads |
| `strong-N25` | Dentons US LLP | Accounts Payable Clerk | Open | UltiPro Dentons Accounts Payable Clerk, posted November 13, 2026, Quick apply |
| `stretch-S4` | Solina | Purchasing Coordinator (R-1007) | Open | Solina Workday R-1007 Purchasing Coordinator - onsite, Eastvale + Bolingbrook, posted 7 days ago, Apply |
| `stretch-P3` | AAR | Credit Analyst | Open | Taleo: Job Description - Credit Analyst (18710) loads, no closure text |
| `stretch-S3` | Wintrust | Fraud Analyst | Open | Wintrust Workday Fraud Analyst, Rosemont, Apply |
| `strong-N9` | Henricksen | Accounts Payable Specialist | Open | Paylocity Henricksen & Co Accounts Payable Specialist, Oak Brook, Apply |
| `strong-R2` | Metra | Office Services Clerk Lead | Open | Cadient: Office Services Clerk Lead-Metra loads |
| `strong-N24` | BEAR Construction | Accounts Payable Specialist | Open | bearcc.com/careers lists ILLINOIS - ROLLING MEADOWS Accounts Payable Specialist |
| `strong-N27` | Reliable Safety & Flow | Accounts Payable Specialist | Open | Pinpoint Accounts Payable Specialist - Oak Brook loads |
| `strong-S3` | Ace Hardware | Accounts Payable Associate (REQ-33649) | Open | Ace Hardware REQ-33649 Accounts Payable Associate loads |
| `stretch-R3` | Madden Mental Health Center (Illinois Department of Human Services) | Office Coordinator | Open | jobs2web Madden OFFICE COORDINATOR, Req 59196, opening 12/01/2026, closing 12/14/2026 |
| `stretch-R5` | Magid Glove & Safety | Distributor Sales Representative | Open | Magid saashr careers list: Distributor Sales Representative, Romeoville, $26.56-$34.06/hr, Apply |
| `stretch-R4` | First Chicago Insurance | Auto Claims Adjuster Trainee | Open | ApplicantPro Auto Claims Adjuster Trainee, posted 01-Dec-2026, Bedford Park, $20-30/hr |
| `stretch-A3` | Advocate Health | Accounts Payable Analyst | Open | Advocate Health Accounts Payable Analyst (24099701) loads |
| `stretch-N14` | Wintrust Wealth Management | Trust Associate I | Open | Wintrust Workday Trust Associate I, Rosemont, Apply |
| `stretch-N3` | Oak Street Health · CVS Health | Welcome Coordinator – Bilingual Spanish Required | Open | CVS: Welcome Coordinator - Bilingual Spanish Required, 3046 W 127th St, loads |
| `stretch-N6` | AdventHealth | Registration Specialist | Closed, moved | AdventHealth jobs/24260021 redirects to jobs.adventhealth.com/job-not-found/ "Page Not Found"; also Workday R-0415365 (ADVENTHEALTH-BOLINGBROOK Registration Specialist): "The page you are looking for doesn't exist."; also LinkedIn 4495841316 (Registration Specialist \| AdventHealth, Bolingbrook, reposted 4 days ago, 45 clicked apply): "Not currently accepting applications" |
| `stretch-N7` | Athletico | Spanish Speaking Front Office Coordinator | Open | iCIMS: Spanish Speaking Front Office Coordinator, US-IL-Melrose Park, 2 weeks ago, Req 2026-68820, Apply (screenshot) |
| `near-R29` | Old National Bank | Digital Consumer Lending Specialist | Open | iCIMS iframe: Digital Consumer Lending Spec, US-MN-Chanhassen \| US-IL-Tinley Park, Req 2026-20956 |
| `stretch-P8` | Ozinga | Inside Sales Representative | Open | Ozinga Inside Sales Representative, Mokena, loads |
| `stretch-R8` | Cook County Health | Third Party Billing and Follow Up Representative | Open | Cook County Taleo 00139001 Third Party Billing and Follow Up Rep, posted May 18, 2026, Closing Date: Ongoing |
| `stretch-P4` | Edward Don & Company (Sysco) | Credit Supervisor | Open | Sysco careers: Credit Supervisor at SYSCO loads |
| `stretch-R9` | Illinois Attorney General | Administrative Clerk 26-35 | Open | GovernmentJobs Administrative Clerk 26-35, Chicago, Apply, no closure text |
| `stretch-N4` | PNC | Bilingual Spanish Teller | Open | PNC Bilingual Spanish Teller, Crest Hill, loads |
| `stretch-N24` | Fifth Third Bank | CSR/Teller – Orland Park – FT | Open | Fifth Third Workday CSR/Teller - Orland Park - FT, posted 24 days ago, End Date December 18, 2026 |
| `stretch-N25` | Old National Bank | Client Service Representative | Open | iCIMS iframe: Client Service Representative, US-IL-Tinley Park, Req 2026-20352 |
| `stretch-N26` | Fifth Third Bank | Float CSR/Teller – South Holland – Full-Time | Open | Fifth Third Workday Float CSR/Teller - South Holland, End Date December 31, 2026 |
| `stretch-A5` | CorVel | Workers’ Compensation Claims Specialist | Open | UltiPro CorVel WC Claims Specialist, posted on November 16, 2026, Apply now |
| `strong-N26` | Independence Pet Group | Accounts Payable Specialist | Open | Independence Pet Group Workday Accounts Payable Specialist (JR103210) loads |
| `stretch-N11` | Reverb | Trust & Safety Intelligence Analyst | Open | Rippling Reverb Trust & Safety Intelligence Analyst loads |
| `near-R19` | Diocese of Joliet | Bilingual Office Administrator to the Bishop | Open | Diocese of Joliet opportunities page lists (Nov 5, 2026) Crest Hill Bilingual Office Administrator for the Bishop |
| `stretch-N17` | RB Global · IAA | Buyer Care Specialist I | Open | RB Global careers Buyer Care Specialist I (job 11425) loads |
| `stretch-P13` | Marquette Bank | Loan Documentation Specialist | Open | ADP: Loan Documentation Specialist, Orland Park, 5 days ago, Requisition ID 2271, Apply |
| `stretch-N9` | Ramp | Fraud Operations Specialist | Open | Ashby Ramp Fraud Operations Specialist loads |
| `stretch-A1` | Wintrust | Default Loan Servicing Specialist | Open | Wintrust Workday Default Loan Servicing Specialist, Apply |
| `near-R24` | First Chicago Insurance | Total Loss Claims Specialist | Open | ApplicantPro Total Loss Claims Specialist, posted 02-Dec-2026 |
| `near-R22` | Illinois Attorney General | Legal Secretary 26-44 | Open | GovernmentJobs Legal Secretary 26-44, Chicago, Apply |
| `stretch-A4` | First Chicago Insurance | Entry-level Claims Call Center Specialist | Open | ApplicantPro Entry-level Claims Call Center Specialist, posted 11-Nov-2026 |
| `bridge-N2` | Prairie-Hills Elementary School District 144 | Anticipated Accounts Payable Specialist | Open | AppliTrack PHSD144: Openings as of 12/7/2026, Anticipated Accounts Payable Specialist JobID 2884, closing 12/11/2026 |
| `bridge-S1` | Homewood-Flossmoor HSD 233 | Payroll and Bookkeeping Assistant | Open | AppliTrack D233: Payroll and Bookkeeping Assistant, JobID 1666, posted 8/20/2026, closing Until filled |
| `strong-N30` | Castle Automotive Group | Accounting Clerk | Open | Hireology Castle Automotive Accounting Clerk, Oakbrook Terrace, $22-26/hr, APPLY NOW |
| `bridge-N3` | Lauterbach & Amen | Accounts Payable Clerk | Open | ApplicantStack Lauterbach & Amen Accounts Payable Clerk ID 1133 |
| `bridge-S2` | Le Méridien / Crescent Hotels | Accounting Clerk | Open | Hospitality Online: Accounting Clerk, Le Meridien Chicago - Oakbrook Center, loads |
| `bridge-R2` | Moraine Valley Community College | Human Resources Assistant | Open | Moraine Valley posting SS00657P Human Resources Assistant, open 12/01/2026, Open Until Filled, Apply |
| `bridge-A2` | Chicagoland Equipment & Supply | AP/AR Specialist | Open | Paylocity Chicagoland Equipment & Supply Accounts Payable & Receivable Specialist, Hodgkins, Apply |
| `bridge-A1` | Berwyn North SD 98 | Accounts Payable Generalist | Open | AppliTrack D98: Openings as of 12/7/2026, Accounts Payable Generalist JobID 1085, posted 8/25/2026 |
| `strong-N29` | Saddle Creek Logistics Services | Accounting Clerk | Open | Saddle Creek Workday Accounting Clerk (Mon.-Fri. 7A-3:30P), Joliet, posted 6 days ago, R29168 |
| `strong-N10` | Milton Industries | Accounts Payable Clerk | Open | Paylocity Milton Industries Accounts Payable Clerk, Chicago, Apply |
| `bridge-N9` | Prairie-Hills Elementary School District 144 | Anticipated Payroll Specialist | Open | AppliTrack PHSD144: Anticipated Payroll Specialist JobID 2885, posted 12/1/2026, closing 12/11/2026 |
| `strong-A6` | ENTACT | Accounts Payable Clerk | Open | entact.com/careers Paycor list (screenshot) shows Accounts Payable Clerk - Westmont, IL and Accounts Payable Clerk - Naperville, IL |
| `bridge-R1` | Pace Suburban Bus | Administrative Secretary Payroll | Open | Pace Oracle job 323 Administrative Secretary Payroll, Bridgeview, loads |
| `bridge-R3` | Village of Bolingbrook | Secretary (Level I), Community Development | Closed, moved | Bolingbrook Munis page lists Openings: 3 (Assistant Director of Finance 10/02, Police Officer - Entry Level 11/02, Code Enforcement Officer (Full-Time) 11/19); no Secretary. OpenGov form categories/1089/record-types/6708 returns "404 Not found ... page ... does not exist" |
| `bridge-N5` | Henricksen | Purchasing Coordinator | Open | Paylocity Henricksen & Co Purchasing Coordinator, Oak Brook, Apply |
| `bridge-N7` | Oncourse Home Solutions | Specialist, Accounts Payable Compliance | Open | UKG Oncourse Specialist, Accounts Payable Compliance, posted November 25, 2026, Apply now |
| `bridge-A3` | 41 North Contractors | Accounting Clerk | Open | Paylocity 41 North Contractors Accounting Clerk, Lisle, Apply |
| `near-R28` | Hendrickson | Purchasing Process Coordinator | Open | ADP myjobs Hendrickson Purchasing Process Coordinator #26-1381, Woodridge, Apply |
| `near-R23` | Illinois Attorney General | Accountant, Charitable Trust 26-26 | Open | GovernmentJobs Accountant, Charitable Trust, Chicago, #26-26, Apply |
| `bridge-N10` | First Chicago Insurance | Direct Bill Assistant | Open | ApplicantPro Direct Bill Assistant, posted 11-Nov-2026, Bedford Park |
| `near-R14` | Rich Township HSD 227 | Secretary / Food Service Bookkeeper | Open | AppliTrack Rich 227 (openings as of 12/7/2026): Secretary/Food Service Bookkeeper JobID 4701, posted 10/28, Until Filled |
| `near-R15` | Rich Township HSD 227 | Administrative Assistant to the Assistant Superintendent of Business and Operations | Open | AppliTrack Rich 227: Administrative Assistant to The Assistant Superintendent of Business and Operations JobID 4700, posted 10/28, Until filled |
| `near-R16` | Bremen HSD 228 | Dean’s Secretary | Open | AppliTrack Bremen 228 (as of 12/7/2026): Dean Secretary JobID 1489, posted 11/19/2026, Tinley Park HS |
| `near-R17` | Bremen HSD 228 | Attendance Secretary | Open | AppliTrack Bremen 228: Attendance Secretary JobID 1484, posted 11/10/2026, Tinley Park HS |
| `near-R18` | Joliet Township HSD 204 | Office Professional I – Registrar, Spanish Speaking Preferred | Open | AppliTrack JTHS 204 (as of 12/7/2026): Registrar Spanish Speaking Preferred JobID 4960 West Campus (9/22) and JobID 4988 Central Campus anticipated (11/13), both Until Filled |
| `near-R27` | Best Home Healthcare Network | Home Health Biller | Open | AppOne: Best Home Healthcare Network Home Health Biller page loads, apply, no closure text |
| `near-R20` | Central Credit Union of Illinois | Member Care Representative | Open | Orland Park Chamber job board: Member Care Representative (Central Credit Union of Illinois) still listed |
| `near-R2` | Panduit | Payroll Associate 2 | Open | Panduit Workday Payroll Associate 2, Apply |
| `near-R3` | Village of Oak Park | Account Clerk II | Open | ILCMA: Village of Oak Park Account Clerk II, posted Nov 10, expires Dec 11, 2026; posted until filled, first review Nov 16 |
| `near-R1` | U.S. Bureau of Labor Statistics | Economic Assistant (Spanish) | Open | USAJOBS 893680400 BLS Economic Assistant: Accepting applications, open 11/20/2026 to 12/11/2026 |
| `near-R5` | U.S. Census Bureau | Clerk (Office Automation) | Open | USAJOBS 894347800 Census Clerk (OA): Accepting applications, open 11/30/2026 to 12/30/2026 |
| `near-R4` | Village of Lemont | Finance Customer Service Representative | Open | Lemont employment page: Part-Time Finance Customer Service Representative, Open Until Filled, $23.00/hour + DOQ |
| `near-R6` | Illinois Veterans’ Home at Manteno | Office Associate | Open | jobs2web IVH-M OFFICE ASSOCIATE, opening 12/04/2026, closing 12/21/2026 |
| `near-R7` | Illinois Veterans’ Home at Manteno | Ward Clerk Office Assistant | Open | jobs2web IVH-M WARD CLERK OFFICE ASSISTANT, opening 12/04/2026, closing 12/21/2026 |
| `near-R8` | NuMark Credit Union | Universal Service Representative | Open | ApplicantPro NuMark Universal Service Representative, Warrenville, $23-24/hr |
| `near-R9` | Thornton Township HSD 205 | Financial Assistant | Open | AppliTrack Thornton 205 (as of 12/7/2026): Administrative Assistant- Financial Assistant JobID 8983, posted 11/19, closing 12/31/2026 |
| `near-R10` | Thornton Township HSD 205 | Administrative Assistant, Bursar’s Office | Open | AppliTrack Thornton 205: Administrative Assistant - Bursars Office JobID 8960, posted 10/27, closing 12/31/2026 |
| `near-R11` | Consolidated HSD 230 | Deans’ Specialist | Open | Skyward D230: DEANS' SPECIALIST posting 666, Stagg HS, posted 11/25/2026, Deadline Until Filled, $21.49 |
| `near-R12` | Orland SD 135 | Office Assistant | Open | Red Rover OSD135: Office Assistant 2026-27 RR-162680, $19.00/hr, APPLY NOW, 21 days ago |
| `near-R13` | Village of South Holland | Police Records Clerk | Open | South Holland: SHPD - Full-Time Records Clerk page loads and is still in the Employment Opportunities menu |
| `near-R26` | Pace Suburban Bus | Inventory Controller | Open | Pace Oracle job 328 Inventory Controller, Markham, loads |
| `stretch-N10` | United Airlines | Analyst – Fraud Operations | Open | HiringCafe: Analyst - Fraud Operations (Remote) at United Airlines loads, no expired text |
| `strong-S2` | Revere Electric Supply | Accounts Payable Associate | Open | ZipRecruiter: Revere Electric Supply Accounts Payable Associate, Mokena, Quick Apply |
| `strong-N19` | Chicago & Vicinity Laborers’ District Council Benefit Funds | Customer Service Representative – Bilingual | Open | Indeed: Customer Service Representative (Bilingual) - Westchester, IL 60154; no expired text |
| `strong-N8` | Fitzsimmons Hospital Services | Collections & Accounts Receivable Specialist | Open | Indeed: Collections & Accounts Receivable Specialist - Oak Forest, IL 60452; no expired text |
| `strong-B3` | Amperage Electrical Supply | Credit & Collections Specialist | Open | Indeed: Credit and Collections Specialist - Roselle, IL 60172; no expired text |
| `strong-N15` | Lakeshore Recycling Systems | Collections Specialist | Open | Indeed: Specialist Collections - Rosemont, IL 60018; no expired text |
| `strong-S6` | Securitas Technology | Accounts Receivable Coordinator | Open | Indeed: Accounts Receivable Coordinator - Burr Ridge, Securitas Technology, $17-27/hr, Apply with Indeed (screenshot) |
| `strong-B1` | Fortune Fish & Gourmet | AR Collections Specialist | Open | Indeed: Accounts Receivable Collections Specialist - Bensenville, apply button |
| `strong-N7` | Temperature Equipment Corporation | Sales Order Coordinator | Open | Indeed: Sales Order Coordinator - Tinley Park, apply button |
| `strong-B6` | Smurfit Westrock | Customer Service Representative – Assigned Accounts | Open | Indeed: Customer Service Rep. - (Assigned Accts.) - New Lenox, Smurfit Westrock, "Update resume to apply" (screenshot) |
| `stretch-N19` | Affiliated Customer Service | Billing Coordinator | Open | Indeed: Billing Coordinator - Downers Grove, apply button |
| `strong-A4` | Sonova | Accounts Receivable Specialist | Open | Indeed: Accounts Receivable Specialist - Aurora, Sonova, $54-77k, "Update resume to apply" (screenshot) |
| `strong-N32` | CBC Specialty Beverage | Accounts Receivable Clerk | Open | Indeed: Accounts Receivable Clerk - Chicago 60612, apply button |
| `strong-N31` | Gurtler Industries | B2B Customer Service & Order Management Coordinator | Open | Indeed: B2B Customer Service & Order Management Coordinator - South Holland, apply button |
| `strong-N6` | Express Employment · client undisclosed | Bilingual Customer Service & Account Manager | Open | Indeed: Spanish or Arabic Bilingual CSR paying $20/hr. in Mokena, apply button |
| `strong-P7` | Inland Express | Accounts Receivable & Accounts Payable Specialist | Open | Indeed: Accounts Receivable & Accounts Payable Specialist - Oakbrook Terrace, apply button |
| `strong-P5` | Biehl & Biehl | Commercial Collection Representative | Open | Indeed: Commercial Collection Representative - Carol Stream, apply button |
| `strong-N22` | MedGyn Products | Accounts Receivable Clerk | Open | Indeed: Accounts Receivable Clerk - Westmont 60559, apply button |
| `stretch-P2` | Cozzini Bros. | Senior AR Analyst | Open | Indeed: Senior AR Analyst - Chicago 60631, apply button |
| `strong-B5` | Chervon North America | AP Specialist | Open | Indeed: AP Specialist - Naperville 60563, apply button |
| `stretch-N15` | Damotech | Bilingual Logistics Coordinator | Open | Indeed: Bilingual Logistics Coordinator - Naperville, apply button |
| `stretch-N2` | Savista | Eligibility Specialist I – Bilingual Spanish | Open | Indeed: Eligibility Specialist 1 (Bilingual Spanish Requiered) - Olympia Fields, apply button |
| `stretch-S5` | Oncourse Home Solutions | Contact Center Customer & Sales Representative | Open | Indeed: Sales & Customer Service Representative - Contact Center (Hiring for 1/11/27) - Naperville, apply button |
| `stretch-P5` | JPMorganChase | Loan Origination Specialist III | Open | Indeed: Loan Origination Specialist III (LSLO03) - Chicago 60603, apply button |
| `stretch-N12` | Byram Healthcare | Collections Associate | Open | Indeed: Collections Associate - Downers Grove 60515, apply button |
| `stretch-P6` | Midland Federal Savings & Loan | Commercial Loan Booking Specialist | Open | Indeed: Commercial Loan Booking Specialist - Bridgeview 60445, apply button |
| `strong-A5` | Lithotype | Accounts Payable Clerk | Open | Indeed: Accounts Payable - Bolingbrook 60440 (Lithotype), apply button |
| `bridge-N1` | DuPage Overhead Garage Doors | Accounts Payable / Accounts Receivable Specialist | Open | Indeed: Accounts Payable/Accounts Receivable Specialist - Woodridge 60517, apply button |
| `strong-N11` | Shamrock Labels | Accounting Clerk | Open | Indeed: Accounting Clerk - Oak Brook 60523, apply button |
| `stretch-N20` | Guardian Equipment | Accounting Specialist | Open | Indeed: Accounting Specialist - Chicago 60642, apply button |
| `bridge-N4` | FLX Fabrication | Accounting Assistant | Open | Indeed: Accounting Assistant - Chicago 60609, apply button |
| `stretch-N22` | Sequoia General Contracting | Accounting Administrator | Closed, moved | Indeed jk=564a9dc17eac9814 "Accounting Administrator - Aurora, IL 60505": "This job has expired on Indeed. Reasons could include: the employer is not accept[ing applications]..."; Glassdoor listing (jl=1010342034520) for the same job: "Job expired. This job from Dec 1, 2026 is no longer available for applications." |
| `bridge-N8` | Lumity | Accounting and Operations Assistant | Open | Indeed: Accounting and Operations Assistant - Chicago 60605, apply button |
| `bridge-N6` | City of East Chicago | HR/Payroll Coordinator | Open | Indeed: HR/Payroll Coordinator - East Chicago, IN 46312, apply button |
| `bridge-A4` | Apex | Accounting Intern | Open | Indeed: Accounting Intern - Oak Brook 60523, apply button |
| `near-P2` | Van Drunen Farms | Specialist, Collections (Accounts Receivable & Collections) | Open | Indeed: Specialist, Collections - Momence 60954, apply button |
| `near-P1` | JPMorganChase | Transactions Specialist II – Receivable Operations | Open | Indeed: Transactions Specialist II - Receivable Operations - Chicago 60603, apply button |
| `strong-P4` | The Bolton Group (recruiter for a Bedford Park company) | Credit and Collections Specialist | Open | LinkedIn: Credit and Collections Specialist \| The Bolton Group, Chicago, reposted 2 weeks ago, 88 applicants, apply; no closure text |
| `strong-P3` | O’Hagan Meyer | Accounts Receivable Specialist | Open | LinkedIn: Accounts Receivable Specialist \| O'Hagan Meyer, reposted 4 days ago, apply |
| `strong-P9` | Sidley Austin LLP | Accounts Receivable Specialist | Open | LinkedIn: Accounts Receivable Specialist \| Sidley Austin LLP, reposted 2 weeks ago, apply |
| `strong-P8` | BEARPAW (Romeo & Juliette Inc) | Wholesale Account Coordinator | Open | LinkedIn: Wholesale Account Coordinator \| BEARPAW; no "No longer accepting applications"; apply present |
| `strong-P6` | Cintas | Accounts Receivable Collections Representative | Open | LinkedIn: Accounts Receivable Collections Representative \| Cintas; no closure text; apply present |
| `strong-P10` | Reveal | Collections Specialist | Open | LinkedIn: Collections Specialist \| Reveal, Chicago, reposted 2 weeks ago, 62 people clicked apply |
| `strong-N17` | Traffic Tech | Accounts Receivable Representative | Open | LinkedIn: Accounts Receivable Representative \| Traffic Tech; no closure text; apply present |
| `strong-P12` | Foodservices Brand Group | Customer Service Representative – Retail Accounts | Open | LinkedIn: Customer Service Representative - Retail Accounts \| Foodservices Brand Group; no closure text; apply present |
| `strong-P13` | Uber Freight | Collections Specialist II (Intermodal Transportation) | Open | LinkedIn: Collections Specialist II (Intermodal Transportation) \| Uber Freight; no closure text; apply present |
| `stretch-P7` | Express 4X4 Truck Rental (Sasser) | Senior Accounts Receivable Specialist | Open | LinkedIn: Senior Accounts Receivable and Collections Specialist \| Express 4X4 Truck Rental; no closure text; apply present |
| `stretch-N13` | Elevate | Bilingual Program Support Associate | Open | LinkedIn: Bilingual Program Support Associate \| Elevate; no closure text; apply present |
| `stretch-P9` | Republic Bank of Chicago | Loan Operations Team 3 | Open | LinkedIn: Loan Operations Team 3 \| Republic Bank of Chicago; no closure text; apply present |
| `stretch-P10` | Randa Apparel & Accessories | Associate Account Executive | Open | LinkedIn: Associate Account Executive \| Randa Apparel & Accessories; no closure text; apply present |
| `stretch-P11` | Glanbia | Customer Service Coordinator | Open | LinkedIn: Customer Service Coordinator \| Glanbia, Downers Grove, 1 week ago, 67 people clicked apply, $60K-$70K hybrid, Apply |
| `stretch-P12` | Adyen | Collections Analyst | Open | LinkedIn: Collections Analyst \| Adyen, Chicago, reposted 2 days ago, 79 people clicked apply, Apply |
| `near-P4` | Carhartt | Account Service Rep II | Open | LinkedIn: Account Service Rep II \| Carhartt, Dearborn MI (remote), 2 weeks ago, over 100 clicked apply, Apply |
| `near-P5` | NSI Group | Customer Operations Specialist | Open | LinkedIn: Customer Operations Specialist \| NSI Group, Glendale Heights, reposted 6 days ago, over 100 clicked apply, Apply |
| `near-P3` | Mindr (Intoxalock) | Bilingual Collections Associate – Remote | Open | LinkedIn: Bilingual Collections Associate - Remote \| Mindr, reposted 3 weeks ago, over 100 clicked apply, Apply |
