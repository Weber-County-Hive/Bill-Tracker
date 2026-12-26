/* Hive library standard: call-number block at the bottom of every page, page tools
   (call number, jump menu, copy link, share) and a Top button.
   Add a page to "pages" and every page's list and next/previous update.
   Reads the one shared shelf list in the Hive library (hive-shelves.js),
   so a call number from any Hive repo works in this page's search. */
var HBX = {
  "prefix": "BT",
  "repoName": "The Legislative Docket (Bill-Tracker)",
  "pages": [
    {
      "callNumber": "BT 000.01",
      "slug": "index",
      "name": "The Legislative Docket"
    },
    {
      "callNumber": "BT 000.02",
      "slug": "start-here",
      "name": "Utah Hive Politics | Three bill explainers"
    },
    {
      "callNumber": "BT 000.03",
      "slug": "bill-watch",
      "name": "2027 Bill Watch"
    },
    {
      "callNumber": "BT 000.04",
      "slug": "weber-hive-2027-bill-files",
      "name": "2027 Bill Files to Watch"
    },
    {
      "callNumber": "BT 000.05",
      "slug": "weber-hive-2026-appropriation-requests",
      "name": "2026 Appropriation Requests"
    },
    {
      "callNumber": "BT 000.06",
      "slug": "weber-hive-good-bills-died",
      "name": "The Ones That Didn't Make It"
    },
    {
      "callNumber": "BT 000.07",
      "slug": "weber-hive-datacenters-bills-docket",
      "name": "Data Center Bills Docket"
    },
    {
      "callNumber": "BT 000.08",
      "slug": "water-land-property-rights-local-power-bills",
      "name": "Water, Land, Property Rights & Local Power"
    },
    {
      "callNumber": "BT 100.01",
      "slug": "weber-hive-petition-laws-2016-2026",
      "name": "Ten Years of Petition Laws, 2016–2026"
    },
    {
      "callNumber": "BT 100.02",
      "slug": "weber-hive-petition-laws-2016-2026-plain",
      "name": "Ten Years of Petition Laws, in Plain Words"
    },
    {
      "callNumber": "BT 100.03",
      "slug": "weber-hive-records-laws-2022-2026",
      "name": "Utah's Records Laws, 2022–2026"
    },
    {
      "callNumber": "BT 100.04",
      "slug": "weber-hive-records-laws-2022-2026-plain",
      "name": "Utah's Records Laws, in Plain Words"
    },
    {
      "callNumber": "BT 100.05",
      "slug": "weber-hive-school-book-laws-2022-2026",
      "name": "Utah's School Book Laws, 2022–2026"
    },
    {
      "callNumber": "BT 100.06",
      "slug": "weber-hive-school-book-laws-2022-2026-plain",
      "name": "Utah's School Book Laws, in Plain Words"
    },
    {
      "callNumber": "BT 100.07",
      "slug": "weber-hive-state-grants-to-nonprofits-2024-2026",
      "name": "State Grants to Private Nonprofits, 2024–2026"
    },
    {
      "callNumber": "BT 100.08",
      "slug": "weber-hive-state-grants-to-nonprofits-2024-2026-plain",
      "name": "State Grants to Private Nonprofits, in Plain Words"
    },
    {
      "callNumber": "BT 200.01",
      "slug": "weber-hive-2006-hb120",
      "name": "Hold the Law Until the Vote — H.B. 120 (2006)"
    },
    {
      "callNumber": "BT 200.02",
      "slug": "weber-hive-2006-hb120-plain",
      "name": "Hold the Law Until the Vote, in Plain Words"
    },
    {
      "callNumber": "BT 200.03",
      "slug": "weber-hive-2012-hb108-hb40",
      "name": "2012: The Year Utah Wrote Online Gambling Into Its Ban — H.B. 108 and H.B. 40 (2012)"
    },
    {
      "callNumber": "BT 200.04",
      "slug": "weber-hive-2012-hb108-hb40-plain",
      "name": "2012: The Year Utah Wrote Online Gambling Into Its Ban, in Plain Words — H.B. 108 and H.B. 40 (2012)"
    },
    {
      "callNumber": "BT 200.05",
      "slug": "weber-hive-2013-sb66",
      "name": "Passed the Senate, Never Voted On in the House — S.B. 66 (2013)"
    },
    {
      "callNumber": "BT 200.06",
      "slug": "weber-hive-2013-sb66-plain",
      "name": "Passed the Senate, Never Voted On in the House, in Plain Words"
    },
    {
      "callNumber": "BT 200.07",
      "slug": "weber-hive-2018-hb3001",
      "name": "One Day in December: The Medical Cannabis Replacement — H.B. 3001 (2018)"
    },
    {
      "callNumber": "BT 200.08",
      "slug": "weber-hive-2018-hb3001-plain",
      "name": "One Day in December: The Medical Cannabis Replacement, in Plain Words"
    },
    {
      "callNumber": "BT 200.09",
      "slug": "weber-hive-2019-hb23",
      "name": "The 2019 Bill Where the House Refused a Gambling-Machine Carve-Out — H.B. 23 (2019)"
    },
    {
      "callNumber": "BT 200.10",
      "slug": "weber-hive-2019-hb23-plain",
      "name": "The 2019 Bill Where the House Refused a Gambling-Machine Carve-Out, in Plain Words — H.B. 23 (2019)"
    },
    {
      "callNumber": "BT 200.11",
      "slug": "weber-hive-2019-hb119",
      "name": "The Rewrite: Local Initiatives and Referendums After 2018 — H.B. 119 (2019)"
    },
    {
      "callNumber": "BT 200.12",
      "slug": "weber-hive-2019-hb119-plain",
      "name": "The Rewrite: Local Initiatives and Referendums After 2018, in Plain Words"
    },
    {
      "callNumber": "BT 200.13",
      "slug": "weber-hive-2019-hb133",
      "name": "When a Voter-Passed Law Starts — H.B. 133 (2019)"
    },
    {
      "callNumber": "BT 200.14",
      "slug": "weber-hive-2019-hb133-plain",
      "name": "When a Voter-Passed Law Starts, in Plain Words"
    },
    {
      "callNumber": "BT 200.15",
      "slug": "weber-hive-2019-hb145",
      "name": "Signer Names Online, Rolling Counts — H.B. 145 (2019)"
    },
    {
      "callNumber": "BT 200.16",
      "slug": "weber-hive-2019-hb145-plain",
      "name": "Signer Names Online, Rolling Counts, in Plain Words"
    },
    {
      "callNumber": "BT 200.17",
      "slug": "weber-hive-2019-sb96",
      "name": "Smaller First: The Medicaid Expansion Rewrite — S.B. 96 (2019)"
    },
    {
      "callNumber": "BT 200.18",
      "slug": "weber-hive-2019-sb96-plain",
      "name": "Smaller First: The Medicaid Expansion Rewrite, in Plain Words"
    },
    {
      "callNumber": "BT 200.19",
      "slug": "weber-hive-sb228",
      "name": "CASE 2019-228 — S.B. 228, Public Infrastructure District Act"
    },
    {
      "callNumber": "BT 300.01",
      "slug": "weber-hive-2020-hb75",
      "name": "Repeal the Law, Void the Petition — H.B. 75 (2020)"
    },
    {
      "callNumber": "BT 300.02",
      "slug": "weber-hive-2020-hb75-plain",
      "name": "Repeal the Law, Void the Petition, in Plain Words"
    },
    {
      "callNumber": "BT 300.03",
      "slug": "weber-hive-hb163",
      "name": "CASE 2020-163 — H.B. 163, The One That Actually Worked"
    },
    {
      "callNumber": "BT 300.04",
      "slug": "weber-hive-2020-sb200",
      "name": "\"May, But Is Not Required To\": The Redistricting Replacement — S.B. 200 (2020)"
    },
    {
      "callNumber": "BT 300.05",
      "slug": "weber-hive-2020-sb200-plain",
      "name": "\"May, But Is Not Required To\": The Redistricting Replacement, in Plain Words"
    },
    {
      "callNumber": "BT 300.06",
      "slug": "weber-hive-2020-sb214",
      "name": "The 2020 Law That Made Offering Online Gambling a Felony — S.B. 214 (2020)"
    },
    {
      "callNumber": "BT 300.07",
      "slug": "weber-hive-2020-sb214-plain",
      "name": "The 2020 Law That Made Offering Online Gambling a Felony, in Plain Words — S.B. 214 (2020)"
    },
    {
      "callNumber": "BT 300.08",
      "slug": "weber-hive-sb2001-hb185",
      "name": "CASE 2020-185-BSW — S.B. 2001 & H.B. 185, Repealed Before the Referendum Could Happen"
    },
    {
      "callNumber": "BT 300.09",
      "slug": "weber-hive-2021-hb115",
      "name": "CASE 2021-115 — H.B. 115 (2021), Municipal Boundary Modifications"
    },
    {
      "callNumber": "BT 300.10",
      "slug": "weber-hive-2021-hb115-plain",
      "name": "H.B. 115 (2021), in Plain Words"
    },
    {
      "callNumber": "BT 300.11",
      "slug": "weber-hive-2021-hb136",
      "name": "Badges and Hourly Pay for Gatherers — H.B. 136 (2021)"
    },
    {
      "callNumber": "BT 300.12",
      "slug": "weber-hive-2021-hb136-plain",
      "name": "Badges and Hourly Pay for Gatherers, in Plain Words"
    },
    {
      "callNumber": "BT 300.13",
      "slug": "weber-hive-hb197-2021-voter-affiliation",
      "name": "The Draft He Changed | H.B. 197 (2021) Voter Affiliation Amendments"
    },
    {
      "callNumber": "BT 300.14",
      "slug": "weber-hive-sb233",
      "name": "The Foundation"
    },
    {
      "callNumber": "BT 300.15",
      "slug": "weber-hive-2022-hb218",
      "name": "Signing a Petition on a Screen — H.B. 218 (2022)"
    },
    {
      "callNumber": "BT 300.16",
      "slug": "weber-hive-2022-hb218-plain",
      "name": "Signing a Petition on a Screen, in Plain Words"
    },
    {
      "callNumber": "BT 300.17",
      "slug": "weber-hive-2022-hb462",
      "name": "Added on the Floor: The Transit-Area Referendum Limits — H.B. 462 (2022)"
    },
    {
      "callNumber": "BT 300.18",
      "slug": "weber-hive-2022-hb462-plain",
      "name": "Added on the Floor: The Transit-Area Referendum Limits, in Plain Words"
    },
    {
      "callNumber": "BT 400.01",
      "slug": "weber-hive-2023-hb38",
      "name": "Ten Days' Notice and Bound Packets — H.B. 38 (2023)"
    },
    {
      "callNumber": "BT 400.02",
      "slug": "weber-hive-2023-hb38-plain",
      "name": "Ten Days' Notice and Bound Packets, in Plain Words"
    },
    {
      "callNumber": "BT 400.03",
      "slug": "weber-hive-2023-hb188",
      "name": "The Golf Water Report That Never Came — H.B. 188 (2023)"
    },
    {
      "callNumber": "BT 400.04",
      "slug": "weber-hive-2023-hb188-plain",
      "name": "The Golf Water Report That Never Came, in Plain Words"
    },
    {
      "callNumber": "BT 400.05",
      "slug": "weber-hive-hb491",
      "name": "CASE 2023-491-BSW — H.B. 491, Amendments Related to the Great Salt Lake"
    },
    {
      "callNumber": "BT 400.06",
      "slug": "weber-hive-2023-sb43",
      "name": "Hearing Notices Leave the Newspaper — S.B. 43 (2023)"
    },
    {
      "callNumber": "BT 400.07",
      "slug": "weber-hive-2023-sb43-plain",
      "name": "Hearing Notices Leave the Newspaper, in Plain Words"
    },
    {
      "callNumber": "BT 400.08",
      "slug": "weber-hive-sb107",
      "name": "CASE 2023-107 — S.B. 107, The Fund That Got Swapped for a Highway Account"
    },
    {
      "callNumber": "BT 400.09",
      "slug": "weber-hive-2023-sb120-2025-hb21",
      "name": "Where Seized Gambling Money Goes, and the 2025 Rewrite — S.B. 120 (2023) and H.B. 21 (2025)"
    },
    {
      "callNumber": "BT 400.10",
      "slug": "weber-hive-2023-sb120-2025-hb21-plain",
      "name": "Where Seized Gambling Money Goes, and the 2025 Rewrite, in Plain Words — S.B. 120 (2023) and H.B. 21 (2025)"
    },
    {
      "callNumber": "BT 400.11",
      "slug": "weber-hive-2023-sb199",
      "name": "Two-Thirds, Then Unanimous: The Land Use Referendum Rule — S.B. 199 (2023)"
    },
    {
      "callNumber": "BT 400.12",
      "slug": "weber-hive-2023-sb199-plain",
      "name": "Two-Thirds, Then Unanimous: The Land Use Referendum Rule, in Plain Words"
    },
    {
      "callNumber": "BT 400.13",
      "slug": "weber-hive-2024-hb261",
      "name": "H.B. 261 (2024): Equal Opportunity Initiatives"
    },
    {
      "callNumber": "BT 400.14",
      "slug": "weber-hive-2024-hb261-plain",
      "name": "H.B. 261 (2024): Equal Opportunity Initiatives, in Plain Words"
    },
    {
      "callNumber": "BT 400.15",
      "slug": "weber-hive-hb373",
      "name": "CASE 2024-373-BSW — H.B. 392 & H.B. 373, Repealing the Board It Created"
    },
    {
      "callNumber": "BT 400.16",
      "slug": "weber-hive-2024-hb379",
      "name": "Who Picks the Federalism Commission's Extra Seats — H.B. 379 (2024)"
    },
    {
      "callNumber": "BT 400.17",
      "slug": "weber-hive-2024-hb379-plain",
      "name": "Who Picks the Federalism Commission's Extra Seats, in Plain Words"
    },
    {
      "callNumber": "BT 400.18",
      "slug": "weber-hive-2024-hb502",
      "name": "The Zoning Override That Became a Study — H.B. 502 (2024)"
    },
    {
      "callNumber": "BT 400.19",
      "slug": "weber-hive-2024-hb502-plain",
      "name": "The Zoning Override That Became a Study, in Plain Words"
    },
    {
      "callNumber": "BT 400.20",
      "slug": "weber-hive-2024-hb562",
      "name": "Eight Days to Build a Stadium District — H.B. 562 (2024)"
    },
    {
      "callNumber": "BT 400.21",
      "slug": "weber-hive-2024-hb562-plain",
      "name": "Eight Days to Build a Stadium District, in Plain Words"
    },
    {
      "callNumber": "BT 400.22",
      "slug": "weber-hive-2024-sb57",
      "name": "When the Legislature Can Tell Officers Not to Enforce a Federal Rule — S.B. 57 (2024)"
    },
    {
      "callNumber": "BT 400.23",
      "slug": "weber-hive-2024-sb57-plain",
      "name": "When the Legislature Can Tell Officers Not to Enforce a Federal Rule, in Plain Words"
    },
    {
      "callNumber": "BT 400.24",
      "slug": "weber-hive-2024-sb86",
      "name": "A Cap and a Hearing for Bonds Voters Never See — S.B. 86 (2024)"
    },
    {
      "callNumber": "BT 400.25",
      "slug": "weber-hive-2024-sb86-plain",
      "name": "A Cap and a Hearing for Bonds Voters Never See, in Plain Words"
    },
    {
      "callNumber": "BT 400.26",
      "slug": "weber-hive-2024-sb107",
      "name": "The Residency Rule That Went Away — S.B. 107 (2024)"
    },
    {
      "callNumber": "BT 400.27",
      "slug": "weber-hive-2024-sb107-plain",
      "name": "The Residency Rule That Went Away, in Plain Words"
    },
    {
      "callNumber": "BT 400.28",
      "slug": "weber-hive-sb169",
      "name": "The Backfill"
    },
    {
      "callNumber": "BT 400.29",
      "slug": "sb258-preliminary-municipalities",
      "name": "One Vote, Four Checks"
    },
    {
      "callNumber": "BT 400.30",
      "slug": "weber-hive-sb258",
      "name": "CASE 2024-258 — S.B. 258, Municipal Incorporation Amendments"
    },
    {
      "callNumber": "BT 400.31",
      "slug": "weber-hive-2024-sjr401",
      "name": "Amendment D: Six Weeks After the Ruling — S.J.R. 401 (Amendment D) (2024)"
    },
    {
      "callNumber": "BT 400.32",
      "slug": "weber-hive-2024-sjr401-plain",
      "name": "Amendment D: Six Weeks After the Ruling, in Plain Words"
    },
    {
      "callNumber": "BT 500.01",
      "slug": "weber-hive-hb37",
      "name": "The Threshold Nobody Noticed"
    },
    {
      "callNumber": "BT 500.02",
      "slug": "weber-hive-2025-hb468",
      "name": "Rules for License Plate Readers — H.B. 468 (2025)"
    },
    {
      "callNumber": "BT 500.03",
      "slug": "weber-hive-2025-hb468-plain",
      "name": "Rules for License Plate Readers, in Plain Words"
    },
    {
      "callNumber": "BT 500.04",
      "slug": "weber-hive-2025-hb2001",
      "name": "Repealed Before the Vote: The Union Referendum — H.B. 2001 (2025)"
    },
    {
      "callNumber": "BT 500.05",
      "slug": "weber-hive-2025-hb2001-plain",
      "name": "Repealed Before the Vote: The Union Referendum, in Plain Words"
    },
    {
      "callNumber": "BT 500.06",
      "slug": "weber-hive-2025-sb53",
      "name": "The Residency Rule, Part Two — S.B. 53 (2025)"
    },
    {
      "callNumber": "BT 500.07",
      "slug": "weber-hive-2025-sb53-plain",
      "name": "The Residency Rule, Part Two, in Plain Words"
    },
    {
      "callNumber": "BT 500.08",
      "slug": "weber-hive-sb188-lease-revenue-bonds",
      "name": "The Fix That Was Left to Die — Lease Revenue Bond Amendments — S.B. 188 (2025) and H.B. 332 (2026)"
    },
    {
      "callNumber": "BT 500.09",
      "slug": "weber-hive-sb188-lease-revenue-bonds-plain",
      "name": "The Fix That Was Left to Die, in Plain Words"
    },
    {
      "callNumber": "BT 500.10",
      "slug": "weber-hive-sb207",
      "name": "CASE 2025-207 — S.B. 207, The State Took the Fee Before the County Could Charge It"
    },
    {
      "callNumber": "BT 500.11",
      "slug": "weber-hive-2025-sb277",
      "name": "Seven Seats Became One — S.B. 277 (2025)"
    },
    {
      "callNumber": "BT 500.12",
      "slug": "weber-hive-2025-sb277-plain",
      "name": "Seven Seats Became One, in Plain Words"
    },
    {
      "callNumber": "BT 500.13",
      "slug": "weber-hive-sb333",
      "name": "A Stadium-Shaped Loophole — CASE 2025-333"
    },
    {
      "callNumber": "BT 500.14",
      "slug": "weber-hive-sb337",
      "name": "The One Authority to Rule Them All"
    },
    {
      "callNumber": "BT 600.01",
      "slug": "weber-hive-hb2-pioneer-trail",
      "name": "Four Doors to One Trail | H.B. 2 (2026) Pioneer Trail Grants"
    },
    {
      "callNumber": "BT 600.02",
      "slug": "weber-hive-hb17",
      "name": "CASE 2026-017 — H.B. 17, The Loophole That Replaced the Loophole"
    },
    {
      "callNumber": "BT 600.03",
      "slug": "weber-hive-2026-hb31",
      "name": "H.B. 31 (2026): School Spending Reports and Contractor Pay"
    },
    {
      "callNumber": "BT 600.04",
      "slug": "weber-hive-2026-hb31-plain",
      "name": "H.B. 31 (2026): School Spending Reports and Contractor Pay, in Plain Words"
    },
    {
      "callNumber": "BT 600.05",
      "slug": "weber-hive-2026-hb32",
      "name": "Training for Every Signature Gatherer — H.B. 32 (2026)"
    },
    {
      "callNumber": "BT 600.06",
      "slug": "weber-hive-2026-hb32-plain",
      "name": "Training for Every Signature Gatherer, in Plain Words"
    },
    {
      "callNumber": "BT 600.07",
      "slug": "weber-hive-hb33-2026-political-signs",
      "name": "Smaller Exemption, New Exemption | H.B. 33 (2026) Political Signs Amendments"
    },
    {
      "callNumber": "BT 600.08",
      "slug": "weber-hive-hb60",
      "name": "CASE 2026-060-BSW — H.B. 60, Water Rights Amendments"
    },
    {
      "callNumber": "BT 600.09",
      "slug": "weber-hive-hb61",
      "name": "Less Detail, No Records"
    },
    {
      "callNumber": "BT 600.10",
      "slug": "weber-hive-hb75",
      "name": "The Same Sponsors, Written the Other Way — H.B. 75"
    },
    {
      "callNumber": "BT 600.11",
      "slug": "weber-hive-2026-hb77",
      "name": "The Review Line Moved for Business Property — H.B. 77 (2026)"
    },
    {
      "callNumber": "BT 600.12",
      "slug": "weber-hive-2026-hb77-plain",
      "name": "The Review Line Moved for Business Property, in Plain Words"
    },
    {
      "callNumber": "BT 600.13",
      "slug": "weber-hive-hb125",
      "name": "CASE 2026-125-BSW — H.B. 157 & H.B. 125, Six Hours, Two Bills, $5 Million"
    },
    {
      "callNumber": "BT 600.14",
      "slug": "weber-hive-2026-hb167",
      "name": "Posting Who Signed a Candidate's Petition — H.B. 167 (2026)"
    },
    {
      "callNumber": "BT 600.15",
      "slug": "weber-hive-2026-hb167-plain",
      "name": "Posting Who Signed a Candidate's Petition, in Plain Words"
    },
    {
      "callNumber": "BT 600.16",
      "slug": "weber-hive-hb236",
      "name": "CASE 2026-236-BSW — H.B. 236, Truth in Taxation Amendments"
    },
    {
      "callNumber": "BT 600.17",
      "slug": "weber-hive-2026-hb242",
      "name": "Rules for Taking Signatures Back — H.B. 242 (2026)"
    },
    {
      "callNumber": "BT 600.18",
      "slug": "weber-hive-2026-hb242-plain",
      "name": "Rules for Taking Signatures Back, in Plain Words"
    },
    {
      "callNumber": "BT 600.19",
      "slug": "weber-hive-2026-hb243",
      "name": "The Prop-Bet Bill the AG's Office Asked to Widen — H.B. 243 (2026)"
    },
    {
      "callNumber": "BT 600.20",
      "slug": "weber-hive-2026-hb243-plain",
      "name": "The Prop-Bet Bill the AG's Office Asked to Widen, in Plain Words — H.B. 243 (2026)"
    },
    {
      "callNumber": "BT 600.21",
      "slug": "weber-hive-hb249",
      "name": "CASE 2026-249 — H.B. 249, Federal Funds Modifications"
    },
    {
      "callNumber": "BT 600.22",
      "slug": "weber-hive-hb273",
      "name": "CASE 2026-273-BSW — H.B. 273, Classroom Technology Amendments"
    },
    {
      "callNumber": "BT 600.23",
      "slug": "weber-hive-hb276",
      "name": "AI-Made Intimate Images and the Final Version — H.B. 276"
    },
    {
      "callNumber": "BT 600.24",
      "slug": "weber-hive-hb286",
      "name": "CASE 2026-286 — H.B. 286, AI Transparency Act"
    },
    {
      "callNumber": "BT 600.25",
      "slug": "weber-hive-hb330",
      "name": "A Defense for Permitted Conduct — H.B. 330"
    },
    {
      "callNumber": "BT 600.26",
      "slug": "weber-hive-hb349",
      "name": "CASE 2026-349 — H.B. 349, The Loan Program That Got Downgraded to a Suggestion"
    },
    {
      "callNumber": "BT 600.27",
      "slug": "weber-hive-hb378",
      "name": "CASE 2026-378 — H.B. 378, The Dust Rule With No Rules Left"
    },
    {
      "callNumber": "BT 600.28",
      "slug": "weber-hive-hb410-348",
      "name": "H.B. 410 + H.B. 348 — Great Salt Lake Water Leasing"
    },
    {
      "callNumber": "BT 600.29",
      "slug": "weber-hive-2026-hb422",
      "name": "PID Board Disclosures, and a Way to Close a PID — H.B. 422 (2026)"
    },
    {
      "callNumber": "BT 600.30",
      "slug": "weber-hive-2026-hb422-plain",
      "name": "PID Board Disclosures, and a Way to Close a PID, in Plain Words"
    },
    {
      "callNumber": "BT 600.31",
      "slug": "weber-hive-hb457",
      "name": "County Islands and the County Auditor — H.B. 457"
    },
    {
      "callNumber": "BT 600.32",
      "slug": "weber-hive-hb475",
      "name": "CASE 2026-475-BSW — H.B. 475, Development Planning and Coordination Amendments"
    },
    {
      "callNumber": "BT 600.33",
      "slug": "weber-hive-hb492-housing-partnership",
      "name": "The Loan That Lost Its Label"
    },
    {
      "callNumber": "BT 600.34",
      "slug": "weber-hive-hb492",
      "name": "CASE 2026-492-BSW — H.B. 492, Transportation, Infrastructure, and Housing Amendments"
    },
    {
      "callNumber": "BT 600.35",
      "slug": "weber-hive-2026-hb501",
      "name": "A Water Bill Built on a $1.2 Billion-a-Year Estimate — H.B. 501 (2026)"
    },
    {
      "callNumber": "BT 600.36",
      "slug": "weber-hive-2026-hb501-plain",
      "name": "A Water Bill Built on a $1.2 Billion-a-Year Estimate, in Plain Words"
    },
    {
      "callNumber": "BT 600.37",
      "slug": "weber-hive-dc-hb507",
      "name": "The One-Year Gap — H.B. 507's Data Center Rules"
    },
    {
      "callNumber": "BT 600.38",
      "slug": "weber-hive-hb507",
      "name": "H.B. 507 — State Coordination of Regional and Local Economic Development Projects Amendments"
    },
    {
      "callNumber": "BT 600.39",
      "slug": "weber-hive-hb509",
      "name": "CASE 2026-509 — H.B. 509, From Protection to Just a Study"
    },
    {
      "callNumber": "BT 600.40",
      "slug": "weber-hive-hb510",
      "name": "CASE 2026-510 — H.B. 510, Municipal Incorporation Modifications"
    },
    {
      "callNumber": "BT 600.41",
      "slug": "weber-hive-hb545",
      "name": "H.B. 545 (2026) — Budgetary Modifications"
    },
    {
      "callNumber": "BT 600.42",
      "slug": "weber-hive-hb546",
      "name": "CASE 2026-546 — H.B. 546, Public Lands Duty of Care Amendments"
    },
    {
      "callNumber": "BT 600.43",
      "slug": "weber-hive-2026-hb575",
      "name": "A Gas Tax Cut, and Refinery Numbers Sealed Off — H.B. 575 (2026)"
    },
    {
      "callNumber": "BT 600.44",
      "slug": "weber-hive-2026-hb575-plain",
      "name": "A Gas Tax Cut, and Refinery Numbers Sealed Off, in Plain Words"
    },
    {
      "callNumber": "BT 600.45",
      "slug": "weber-hive-2026-hb591",
      "name": "The Nuisance Law That Kept One Lawsuit for the AG — H.B. 591 (2026)"
    },
    {
      "callNumber": "BT 600.46",
      "slug": "weber-hive-2026-hb591-plain",
      "name": "The Nuisance Law That Kept One Lawsuit for the AG, in Plain Words — H.B. 591 (2026)"
    },
    {
      "callNumber": "BT 600.47",
      "slug": "weber-hive-sb12",
      "name": "CASE 2026-012 — S.B. 12, Sixteen Extensions, Four Exceptions"
    },
    {
      "callNumber": "BT 600.48",
      "slug": "weber-hive-sb44",
      "name": "S.B. 44 — Statewide Resource Management Plan Amendments"
    },
    {
      "callNumber": "BT 600.49",
      "slug": "weber-hive-sb65-case-file",
      "name": "Case File: The Bill That Won't Die — SB37 / SB65"
    },
    {
      "callNumber": "BT 600.50",
      "slug": "weber-hive-sb78",
      "name": "S.B. 78 — Property Tax Relief Amendments"
    },
    {
      "callNumber": "BT 600.51",
      "slug": "weber-hive-sb197",
      "name": "CASE 2026-197 — S.B. 197, Transportation Funding and Governance Amendments"
    },
    {
      "callNumber": "BT 600.52",
      "slug": "weber-hive-sb206",
      "name": "CASE 2026-206 — S.B. 206, Tax Amendments"
    },
    {
      "callNumber": "BT 600.53",
      "slug": "weber-hive-sb225",
      "name": "S.B. 225 — Public Corporation Amendments"
    },
    {
      "callNumber": "BT 600.54",
      "slug": "weber-hive-sb227",
      "name": "From Damages Caps to an Employer Rule — S.B. 227"
    },
    {
      "callNumber": "BT 600.55",
      "slug": "weber-hive-2026-sb235",
      "name": "A Raise for One Office Became a Raise for Another — S.B. 235 (2026)"
    },
    {
      "callNumber": "BT 600.56",
      "slug": "weber-hive-2026-sb235-plain",
      "name": "A Raise for One Office Became a Raise for Another, in Plain Words"
    },
    {
      "callNumber": "BT 600.57",
      "slug": "weber-hive-sb242",
      "name": "CASE 2026-242 — S.B. 242, Transportation Amendments"
    },
    {
      "callNumber": "BT 600.58",
      "slug": "weber-hive-sb254",
      "name": "CASE 2026-254 — S.B. 254, Renamed, Recut, and Redirected in Nine Hours"
    },
    {
      "callNumber": "BT 600.59",
      "slug": "weber-hive-2026-sb312",
      "name": "S.B. 312 (2026): Educator License Amendments"
    },
    {
      "callNumber": "BT 600.60",
      "slug": "weber-hive-2026-sb312-plain",
      "name": "S.B. 312 (2026): Educator License Amendments, in Plain Words"
    },
    {
      "callNumber": "BT 600.61",
      "slug": "weber-hive-2026-sb318",
      "name": "No Secret Deals with Data Centers — S.B. 318 (2026)"
    },
    {
      "callNumber": "BT 600.62",
      "slug": "weber-hive-2026-sb318-plain",
      "name": "No Secret Deals with Data Centers, in Plain Words"
    },
    {
      "callNumber": "BT 600.63",
      "slug": "weber-hive-hjr7",
      "name": "CASE 2026-HJR7 — H.J.R. 7, Never Got Its Vote"
    }
  ],
  "shelves": {
    "000": "Start here",
    "100": "Laws by topic, 2016–2026",
    "200": "Bills from 2006 to 2019",
    "300": "Bills from 2020 to 2022",
    "400": "Bills from 2023 and 2024",
    "500": "Bills from 2025",
    "600": "Bills from 2026"
  },
  "toolsAfter": [
    "header.masthead",
    "header.band",
    "header"
  ],
  "headings": "body:not(:has(nav.toc,nav.jump-nav)) main h2, body:not(:has(nav.toc,nav.jump-nav)) .wrap > h2",
  "searchBox": "#searchInput"
};
/* Bill-Tracker: add the shelf styles and the shelf block if the page doesn't have them (Dec. 26, 2026) */
(function () {
  if (!document.getElementById("hbx-css")) { var st = document.createElement("style"); st.id = "hbx-css"; st.textContent = ".hbx-top{margin:0}.hbx-slim{background:#0e2438;color:#dbe7f0;font:600 14px/1.4 Arial,sans-serif;padding:7px 20px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.hbx-slim a{color:#F3E3B3;text-decoration:underline}.hbx-tools{max-width:980px;margin:14px auto 4px;padding:0 20px;display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start;font-family:Arial,sans-serif;position:relative;z-index:2}.hbx-tool{display:inline-block;font:700 15px Arial,sans-serif;color:#13233F!important;background:#fff;border:1px solid #c8cfd6;border-radius:6px;padding:9px 13px;text-decoration:none!important;cursor:pointer;line-height:1.2}.hbx-tool:hover{border-color:#13233F}.hbx-cnchip b{color:#1f5f9e;font-family:ui-monospace,Menlo,monospace}.hbx-jump{flex-basis:100%;order:5;border:1px solid #c8cfd6;border-radius:6px;background:#fff;color:#13233F}.hbx-jump summary{cursor:pointer;padding:9px 13px;font:700 15px Arial,sans-serif}.hbx-jump ol{margin:0;padding:4px 16px 12px 36px}.hbx-jump li{margin:6px 0;font-size:16.5px}.hbx-jump a{color:#13233F}.hbx-shelfwrap{background:#0e2438;color:#dbe7f0;padding:26px 20px 30px;font:16px/1.5 Arial,sans-serif;margin-top:48px;position:relative;z-index:1}.hbx-shelfwrap .in{max-width:900px;margin:0 auto}.hbx-shelf{border:2px dashed #9fd0ee;border-radius:10px;padding:16px 18px}.hbx-cn-big{font:600 17px ui-monospace,Menlo,monospace;margin-bottom:12px;color:#fff}.hbx-cn-big b{color:#9fd0ee}.hbx-nav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}.hbx-nav-btn{flex:1;min-width:220px;background:#12304a;border:1px solid #4d86ad;border-radius:8px;padding:12px 14px;color:#fff!important;text-decoration:none!important;font-size:16px}.hbx-nav-btn b{color:#9fd0ee;font-family:ui-monospace,Menlo,monospace}.hbx-off{opacity:.5}.hbx-list summary{cursor:pointer;font-weight:700;padding:6px 0}.hbx-list ol{list-style:none;margin:6px 0 0;padding:0}.hbx-list li{padding:6px 0;border-bottom:1px solid #2b4a63}.hbx-list a{color:#fff!important;text-decoration:none}.hbx-shelf-head{color:#9fd0ee;font:600 13px ui-monospace,Menlo,monospace;letter-spacing:.1em}.hbx-cn{font-family:ui-monospace,Menlo,monospace;color:#9fd0ee;margin-right:6px}.hbx-find{margin:14px 0 4px}.hbx-find label{display:block;font-weight:700;margin-bottom:6px}.hbx-find div{display:flex;gap:8px;flex-wrap:wrap}.hbx-find input{flex:1;min-width:0;width:100%;padding:12px 14px;font-size:17px;border:2px solid #4d86ad;border-radius:6px;color:#13233F;background:#fff}.hbx-find button{padding:12px 18px;font-size:16px;font-weight:700;background:#9fd0ee;color:#0e2438;border:0;border-radius:6px;cursor:pointer}.hbx-search{font-size:15px;margin-top:12px}.hbx-search a,.hbx-search b{color:#9fd0ee}.hbx-totop{display:none;position:fixed;right:16px;bottom:16px;z-index:50;background:#0e2438;color:#fff!important;border:2px solid #9fd0ee;border-radius:24px;padding:10px 16px;font:700 15px Arial,sans-serif;text-decoration:none!important;box-shadow:0 2px 8px rgba(0,0,0,.25)}.hbx-dates{font-family:ui-monospace,Menlo,monospace;font-size:13px}.hbx-tools{margin-bottom:14px}.hbx-shelfwrap+.hb-foot{margin-top:0}.hbx-shelf details.hbx-list li,.hbx-shelf details.hbx-list p{font-size:16px!important}.hbx-shelfwrap+.hb-foot{margin-top:0}"; document.head.appendChild(st); }
  if (!document.getElementById("hbx-shelf")) {
    var w = document.createElement("div"); w.className = "hbx-shelfwrap"; w.innerHTML = '<div class="in"><div class="hbx-shelf" id="hbx-shelf"></div></div>';
    var foot = document.querySelector(".hb-foot") || document.querySelector("body > footer");
    if (foot && foot.parentNode) foot.parentNode.insertBefore(w, foot); else document.body.appendChild(w);
  }
})();
(function () {
  var C = HBX, P = C.prefix;
  var LIST_URL = "https://weber-county-hive.github.io/-weber-county-hive-index/hive-shelves.js";
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var list = C.pages.slice().sort(function (a, b) { return a.callNumber.localeCompare(b.callNumber, undefined, { numeric: true }); });
  var file = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  var i = list.findIndex(function (p) { return p.slug === file; }); if (i < 0) i = 0;
  var me = list[i], prev = list[i - 1], next = list[i + 1];
  var shelfOf = function (p) { return p.callNumber.split(" ")[1].split(".")[0]; };
  function ready(fn) {
    if (window.HIVE_SHELVES) return fn();
    var s = document.createElement("script"); s.src = LIST_URL + "?v=1"; s.onload = fn; s.onerror = fn; document.head.appendChild(s);
  }
  function localSearch(v) {
    var box = document.querySelector(C.searchBox || "#__none");
    if (box) { box.value = v; box.dispatchEvent(new Event("input", { bubbles: true })); box.scrollIntoView({ behavior: "smooth", block: "center" }); return "Showing matches in the list above."; }
    if (window.find && window.find(v, false, false, true)) { return "Found <b>" + esc(v) + "</b> on this page; it's highlighted above."; }
    var hit = list.filter(function (p) { return p.name.toLowerCase().indexOf(String(v).toLowerCase()) > -1; })[0];
    if (hit) { location.href = hit.slug + ".html"; return ""; }
    return "Nothing on this page matches <b>" + esc(v) + "</b>. Try another word.";
  }
  var box = document.getElementById("hbx-shelf");
  if (box) {
    var link = function (p, dir) {
      if (!p) return dir === "prev"
        ? '<a class="hbx-nav-btn" href="https://weber-county-hive.github.io/-weber-county-hive-index/index.html">← <b>HL 000.00</b> The Hive library (every repo)</a>'
        : '<span class="hbx-nav-btn hbx-off">End of shelf →</span>';
      return '<a class="hbx-nav-btn" href="' + p.slug + '.html">' + (dir === "prev" ? "← " : "") + "<b>" + p.callNumber + "</b> " + esc(p.name) + (dir === "next" ? " →" : "") + "</a>";
    };
    var rows = "";
    Object.keys(C.shelves).forEach(function (no) {
      var items = list.filter(function (p) { return shelfOf(p) === no; });
      if (!items.length) return;
      rows += '<li class="hbx-shelf-head">' + P + " " + no + " · " + esc(C.shelves[no]) + "</li>";
      items.forEach(function (p) {
        rows += '<li><a href="' + p.slug + '.html"><span class="hbx-cn">' + p.callNumber + "</span> " + esc(p.name) + (p === me ? " <em>(you are here)</em>" : "") + "</a></li>";
      });
    });
    box.innerHTML =
      '<div class="hbx-cn-big">Call number <b>' + me.callNumber + "</b> · Shelf " + P + " " + shelfOf(me) + " · " + esc(C.shelves[shelfOf(me)]) + "</div>" +
      '<div class="hbx-nav">' + link(prev, "prev") + link(next, "next") + "</div>" +
      '<details class="hbx-list"><summary>See every page on this shelf, by call number</summary><ol>' + rows + "</ol></details>" +
      '<form class="hbx-find" id="hbx-find" role="search"><label for="hbx-q">Look up a call number, name or topic</label>' +
      '<div><input id="hbx-q" type="search" placeholder="e.g. ' + esc(me.callNumber) + ', GV 100.01 or a name"><button type="submit">Search</button></div></form>' +
      '<div class="hbx-search" id="hbx-find-out">Names and topics search this page.</div>';
    ready(function () {
      if (!window.HIVE_SHELVES) return;
      document.getElementById("hbx-find-out").innerHTML = "Names and topics search this page. Call numbers from every shelf work here: " +
        window.HIVE_SHELVES.map(function (s) { return '<a href="' + s.url + '"><b>' + s.prefix + "</b> = " + esc(s.name) + "</a>"; }).join(" · ") + ".";
    });
    var go = function (v) {
      var out = document.getElementById("hbx-find-out");
      var m = String(v).trim().toUpperCase().match(/^([A-Z]{1,5})\s*(\d{3}(?:\.\d{1,2})?)$/);
      if (m && m[1] === P) {
        var hit = list.filter(function (p) { return p.callNumber.indexOf(m[1] + " " + m[2]) === 0; })[0];
        if (hit) { if (hit !== me) location.href = hit.slug + ".html"; else window.scrollTo({ top: 0, behavior: "smooth" }); return; }
        out.innerHTML = "No " + esc(C.repoName) + " page has call number <b>" + esc(m[1] + " " + m[2]) + "</b>."; return;
      }
      if (m) {
        var sh = (window.HIVE_SHELVES || []).filter(function (s) { return s.prefix === m[1]; })[0];
        if (sh) { location.href = sh.url + "?q=" + encodeURIComponent(m[1] + " " + m[2]); return; }
        out.innerHTML = "Call number <b>" + esc(m[1] + " " + m[2]) + "</b>: that shelf doesn't have call numbers yet. Try a name or topic instead."; return;
      }
      var r = localSearch(v); if (r) out.innerHTML = r;
    };
    document.getElementById("hbx-find").addEventListener("submit", function (e) { e.preventDefault(); go(document.getElementById("hbx-q").value); });
    var qp = new URLSearchParams(location.search).get("q");
    if (qp) { document.getElementById("hbx-q").value = qp; ready(function () { go(qp); }); }
  }
  /* Page tools under the page's header */
  var anchor = null; [].concat(C.toolsAfter).some(function (sel) { anchor = document.querySelector(sel); return !!anchor; });
  if (anchor) {
    var heads = [].slice.call(document.querySelectorAll(C.headings || "main h2")).filter(function (h) { return h.textContent.trim(); });
    var used = {};
    var jl = heads.map(function (h) {
      if (!h.id) {
        var id = "s-" + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
        while (used[id] || document.getElementById(id)) id += "-x";
        h.id = id;
      }
      used[h.id] = 1;
      return '<li><a href="#' + h.id + '">' + esc(h.textContent.trim().replace(/\s+/g, " ")) + "</a></li>";
    }).join("");
    var url = location.href.split("#")[0].split("?")[0];
    var tools = document.createElement("div");
    tools.className = "hbx-tools";
    tools.innerHTML =
      '<a class="hbx-tool hbx-cnchip" href="#hbx-shelf" title="Jump to the call number and search">Call number <b>' + me.callNumber + "</b> ↓</a>" +
      (jl ? '<details class="hbx-jump"><summary>Jump to a section</summary><ol>' + jl + "</ol></details>" : "") +
      '<button type="button" class="hbx-tool" id="hbx-copy">Copy link</button>' +
      '<a class="hbx-tool" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '">Share on Facebook</a>';
    anchor.parentNode.insertBefore(tools, anchor.nextSibling);
    var cb = document.getElementById("hbx-copy");
    cb.addEventListener("click", function () {
      var done = function () { cb.textContent = "Link copied ✓"; setTimeout(function () { cb.textContent = "Copy link"; }, 2500); };
      try { navigator.clipboard.writeText(url).then(done, function () { window.prompt("Copy this link:", url); }); }
      catch (e) { window.prompt("Copy this link:", url); }
    });
    tools.querySelectorAll(".hbx-jump a").forEach(function (a) { a.addEventListener("click", function () { tools.querySelector(".hbx-jump").open = false; }); });
  }
  var top = document.createElement("a");
  top.href = "#"; top.className = "hbx-totop"; top.textContent = "↑ Top"; top.setAttribute("aria-label", "Back to top of page");
  top.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  document.body.appendChild(top);
  var showTop = function () { top.style.display = window.scrollY > 900 ? "block" : "none"; };
  window.addEventListener("scroll", showTop, { passive: true }); showTop();
})();

/* Hive footer line: "Page last updated" + "Search every Hive page" + "Browse every page, by shelf".
   One shared file in the Hive library; added Dec. 21, 2026. */
(function(){if(document.getElementById('hive-footer-js'))return;var s=document.createElement('script');s.id='hive-footer-js';s.defer=true;s.src='https://weber-county-hive.github.io/-weber-county-hive-index/hive-footer.js';(document.head||document.documentElement).appendChild(s);})();
