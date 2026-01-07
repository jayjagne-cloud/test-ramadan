export const APP_VERSION = "1.0.0";
export const STORAGE_KEY = "barrkeh_ramadan_v1";

export const PRESENCE = ["Low", "Medium", "High"];

export function blankDay() {
  const salah = {};
  for (const p of ["Fajr","Dhuhr","Asr","Maghrib","Isha"]) {
    salah[p] = { done: false, presence: "Medium" };
  }
  return {
    mood: "",
    notes: "",
    quranTouch: false,
    dhikr: false,
    tawbah: false,
    charity: false,
    salah,
    saved: { ayah: null, name: null, dua: null, ihsaan: null, reminder: null },
    refreshCount: 0
  };
}

export function defaultState() {
  const days = {};
  for (let i=1;i<=30;i++) days[i] = blankDay();

  return {
    meta: { version: APP_VERSION, createdAt: new Date().toISOString() },
    intention: {
      why: "Ya Allah, let this Ramadan return me to You.",
      updatedAt: new Date().toISOString()
    },
    anchor: null, // {type,id} from vault or daily selection
    days,
    weeks: {
      1:{ reflection:"" }, 2:{ reflection:"" }, 3:{ reflection:"" }, 4:{ reflection:"" }
    },
    charity: {
      hiddenTotals: true,
      moneyTotal: 0,
      notes: "",
      ihsaanLog: [] // {date, type, note}
    },
    qadr: {
      nights: { } // key "21".."30": { focus, notes, tahajjudDone, presence }
    },
    care: { lastFeeling: "", notes: "" },
    eid: { reflection:"" },
    afterEid: {
      1:{ reflection:"" },2:{ reflection:"" },3:{ reflection:"" },4:{ reflection:"" },5:{ reflection:"" },6:{ reflection:"" }
    },
    vault: {
      ayat: [], // {id, ref, note, date, tags}
      duas: [],
      names: [],
      nuur: [],
      repentance: []
    }
  };
}

export function calcBarakahProgress(state) {
  // Soft progress score: each day max 6 points (salah done counts as 2 total, others 1)
  let total = 0;
  let done = 0;
  for (let d=1; d<=30; d++) {
    total += 6;
    const day = state.days[d];
    const salahDone = Object.values(day.salah).filter(x => x.done).length;
    if (salahDone >= 3) done += 2;
    if (day.quranTouch) done += 1;
    if (day.dhikr) done += 1;
    if (day.charity) done += 1;
    if (day.tawbah) done += 1;
  }
  const pct = total ? Math.round((done/total)*100) : 0;
  return pct;
}
