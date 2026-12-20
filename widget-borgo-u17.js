// Widget Borgo Palidoro U17 — per Scriptable (gratis su App Store)
// Come usarlo:
// 1. Installa Scriptable, crea un nuovo script e incolla tutto questo codice.
// 2. Chiamalo "Borgo U17" e premi Play: vedi l'anteprima.
// 3. Home iPhone > tieni premuto > + > Scriptable > widget medio >
//    tocca il widget e scegli lo script "Borgo U17".
// Per aggiornare gli impegni basta modificare la lista EVENTS qui sotto.

const EVENTS = [
  { title: "Allenamento U17",        start: "2026-12-21T16:00:00", detail: "16:00-17:30 · campo C11" },
  { title: "Festa di Natale al campo", start: "2026-12-22T18:00:00", detail: "18:00 · campo" },
  { title: "TEST GACON",             start: "2026-12-23T11:30:00", detail: "11:30-12:30 · massimale" },
  { title: "Trevignano - Borgo U17", start: "2026-12-27T15:00:00", detail: "15:00 · campionato, fuori casa" },
  { title: "Allenamento U17",        start: "2026-12-28T16:00:00", detail: "16:00-17:30 · campo C11" },
  { title: "Amichevole U17 vs U16",  start: "2026-12-30T14:30:00", detail: "14:30-16:00 · campo C11" },
  { title: "Amichevole vs Atl. Lodigiani", start: "2027-01-03T16:30:00", detail: "16:30-18:00" },
  { title: "Allenamento U17",        start: "2027-01-04T16:00:00", detail: "16:00-17:30 · campo C11" },
  { title: "Allenamento U17 (compleanno!)", start: "2027-01-05T19:30:00", detail: "19:30-21:00 · campo C11" },
  { title: "Allenamento U17",        start: "2027-01-07T16:00:00", detail: "16:00-17:30 · campo C11" },
  { title: "Borgo U17 - Academy SVS Roma", start: "2027-01-09T15:00:00", detail: "campionato · orario da confermare" },
];

const now = new Date();
const upcoming = EVENTS
  .map(e => ({ ...e, date: new Date(e.start) }))
  .filter(e => e.date > now)
  .sort((a, b) => a.date - b.date);

function countdown(date) {
  const ms = date - now;
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const mins = Math.floor((ms % 3600000) / 60000);
  if (days > 0) return "tra " + days + "g " + hours + "h";
  if (hours > 0) return "tra " + hours + "h " + mins + "m";
  return "tra " + mins + " minuti";
}

const DAYS = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];
const MONTHS = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
function when(date) {
  return DAYS[date.getDay()] + " " + date.getDate() + " " + MONTHS[date.getMonth()];
}

const w = new ListWidget();
w.backgroundColor = new Color("#0a0f0a");
w.setPadding(14, 16, 14, 16);
// Chiedi a iOS di aggiornare circa ogni ora
w.refreshAfterDate = new Date(now.getTime() + 60 * 60 * 1000);

const head = w.addText("BORGO PALIDORO U17");
head.font = Font.boldSystemFont(11);
head.textColor = new Color("#3ddc84");
w.addSpacer(6);

if (upcoming.length === 0) {
  const t = w.addText("Nessun impegno in lista.\nAggiungi le nuove date in EVENTS.");
  t.font = Font.systemFont(14);
  t.textColor = Color.white();
} else {
  const next = upcoming[0];
  const title = w.addText(next.title);
  title.font = Font.boldSystemFont(19);
  title.textColor = Color.white();
  title.minimumScaleFactor = 0.7;

  const sub = w.addText(when(next.date) + " · " + next.detail);
  sub.font = Font.systemFont(13);
  sub.textColor = new Color("#b8c4b8");

  const cd = w.addText(countdown(next.date));
  cd.font = Font.boldSystemFont(15);
  cd.textColor = new Color("#3ddc84");

  if (upcoming[1]) {
    w.addSpacer(8);
    const after = w.addText("Poi: " + upcoming[1].title + " · " + when(upcoming[1].date));
    after.font = Font.systemFont(12);
    after.textColor = new Color("#8a968a");
    after.minimumScaleFactor = 0.7;
  }
}

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  await w.presentMedium();
}
Script.complete();
