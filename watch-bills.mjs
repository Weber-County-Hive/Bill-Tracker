// 2027 bill watcher for The Weber County Hive (runs by itself every hour, see .github/workflows/bills-watch.yml).
// Reads the Legislature's 2027 bill list, matches the bills in watch-bills.json by short title and sponsor,
// and for each watched bill with a number reads its record (le.utah.gov/data/2027GS/<bill>.json):
// last action, hearings on committee agendas, votes. Saves what changed.
//   bills-watch.json  every watched bill with its latest record and change log
//   bills-new.json    what changed in the last 7 days (for the noon and nightly bill runs)
// Reads public pages only. Never posts or sends anything.
import fs from "node:fs";
const BASE = "https://le.utah.gov";
const now = new Date();
const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return d; } };
const clean = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
const norm = s => clean(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const last = s => norm(String(s).split(",")[0]);
const sleep = ms => new Promise(r => setTimeout(r, ms));

const watch = readJSON("watch-bills.json", {bills: []}).bills;
const old = readJSON("bills-watch.json", {bills: []});
const oldBy = new Map((old.bills || []).map(b => [norm(b.title) + "|" + last(b.sponsor), b]));
const firstRun = !(old.bills || []).length;
const errors = [];

// 1) the whole 2027 list
let list = [];
try {
  const r = await fetch(`${BASE}/bills/billSearch.jsp?approp=&comm=&disp=all&rep=&sen=&sess=2027GS&sub=all`);
  const html = await r.text();
  for (const row of html.match(/<tr>[\s\S]*?<\/tr>/g) || []) {
    const td = [...row.matchAll(/<td>([\s\S]*?)<\/td>/g)].map(m => m[1]);
    if (td.length < 6) continue;
    const num = (td[1].match(/static\/(\w+)\.html/) || [])[1] || "";
    list.push({number: num, title: clean(td[2]), sponsor: clean(td[3]), floorSponsor: clean(td[4]), status: clean(td[5])});
  }
} catch (e) { errors.push("bill list: " + e.message); }
if (!list.length) { console.log("bill list could not load; nothing changed", errors); process.exit(0); }

// 2) match and read each watched bill
const out = [];
for (const w of watch) {
  const key = norm(w.title) + "|" + last(w.sponsor);
  const hit = list.find(l => norm(l.title) === norm(w.title) && last(l.sponsor) === last(w.sponsor)) || list.find(l => norm(l.title) === norm(w.title));
  const prev = oldBy.get(key);
  const t = firstRun ? new Date(now.getTime() - 8 * 864e5).toISOString() : now.toISOString();
  const b = {title: w.title, sponsor: w.sponsor, topic: w.topic, number: hit ? hit.number : "", status: hit ? hit.status : "Not on the Legislature's list", floorSponsor: hit ? hit.floorSponsor : "",
    lastAction: prev ? prev.lastAction : "", lastActionDate: prev ? prev.lastActionDate : "", hearings: prev ? prev.hearings || [] : [], link: "", changes: prev ? prev.changes || [] : []};
  if (b.number) {
    b.link = `${BASE}/~2027/bills/static/${b.number}.html`;
    try {
      const r = await fetch(`${BASE}/data/2027GS/${b.number}.json`);
      if (r.ok) {
        const j = await r.json();
        b.lastAction = j.lastAction || ""; b.lastActionDate = j.lastActionDate || "";
        b.primeSponsor = j.primeSponsorName || ""; b.floorSponsor = j.floorSponsorName || b.floorSponsor;
        b.hearings = (j.agendaList || []).map(a => ({date: a.mtgDate || "", committee: a.committeeName || "", place: a.mtgPlace || "", upcoming: !!a.upcomming, agenda: a.agendaURL ? BASE + a.agendaURL : "", minutes: a.minutesURL ? BASE + a.minutesURL : ""}));
        b.actions = (j.actionHistoryList || []).slice(-5).map(a => ({date: a.actionDate || "", action: a.description || "", owner: a.owner || "", vote: a.voteStr || ""}));
      } else errors.push(`${b.number}: HTTP ${r.status}`);
    } catch (e) { errors.push(`${b.number}: ${e.message}`); }
    await sleep(400);
  }
  const what = [];
  if (!prev) what.push("now watched");
  else {
    if (prev.number !== b.number && b.number) what.push("got a number: " + b.number);
    if (prev.status !== b.status) what.push("status: " + b.status);
    if (prev.lastAction !== b.lastAction && b.lastAction) what.push("new action: " + b.lastAction);
    if (JSON.stringify(prev.hearings || []) !== JSON.stringify(b.hearings) && b.hearings.length) what.push("hearing posted or changed");
  }
  if (what.length) b.changes = [{at: t, what}, ...b.changes].slice(0, 30);
  out.push(b);
}

const weekAgo = now.getTime() - 7 * 864e5;
const fresh = out.filter(b => (b.changes[0] && Date.parse(b.changes[0].at) >= weekAgo))
  .map(b => ({number: b.number, title: b.title, sponsor: b.sponsor, topic: b.topic, link: b.link, status: b.status, lastAction: b.lastAction, hearings: b.hearings, what: b.changes[0].what, at: b.changes[0].at}))
  .sort((a, b) => b.at.localeCompare(a.at));
const counts = {numbered: list.filter(l => l.number).length, files: list.length};
const strip = o => JSON.stringify({...o, updated: null});
const all = {updated: now.toISOString(), session: "2027GS", counts, errors, bills: out};
if (strip(all) !== strip(old)) fs.writeFileSync("bills-watch.json", JSON.stringify(all, null, 1) + "\n");
fs.writeFileSync("bills-new.json", JSON.stringify({updated: now.toISOString(), note: "Watched 2027 bills that changed in the last 7 days. Newest first.", counts, errors, bills: fresh}, null, 1) + "\n");
console.log(`list ${list.length} (${counts.numbered} numbered); watched ${out.length}, numbered ${out.filter(b => b.number).length}; changed this week ${fresh.length}; errors ${errors.length}`);
