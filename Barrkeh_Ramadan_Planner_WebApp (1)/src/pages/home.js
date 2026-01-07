import { el, fmtDateISO, toast } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";
import { BANKS } from "../data/banks.js";
import { calcBarakahProgress } from "../storage/model.js";

function todayDayNumber() {
  // Ramadan dates vary; we avoid hard-coding. Default to Day 1, user can choose.
  const state = getState();
  const last = state?.meta?.lastDayViewed || 1;
  return last || 1;
}

export function renderHome() {
  const state = getState();
  const dayNo = todayDayNumber();
  const pct = calcBarakahProgress(state);

  const card = el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "Barrkeh Ramadan Planner"]),
      el("h1",{},["Home"]),
      el("p",{},["A calm companion for your month. Everything saves automatically."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("div",{class:"badge"},[`Barakah Progress: ${pct}%`]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav(`day/${dayNo}`)},[`Open Day ${dayNo}`]),
        el("button",{class:"btn ghost", onclick:()=>nav("timeline")},["Timeline"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"row"},[
          el("div",{},[
            el("div",{class:"small"},["Your Intention (tap to edit in Settings)"]),
            el("div",{style:"font-family: var(--serif); font-size: 16px; line-height: 1.45; margin-top: 6px;"},[
              state.intention?.why || "Ya Allah, let this Ramadan return me to You."
            ])
          ]),
          el("div",{class:"spacer"}),
          el("button",{class:"btn ghost", onclick:()=>nav("settings")},["Edit Intention"])
        ])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"grid"},[
        el("div",{class:"paper"},[
          el("div",{class:"small"},["Today’s Anchor"]),
          el("div",{style:"margin-top:8px; font-size: 14px; line-height:1.6;"},[
            anchorText(state)
          ]),
          el("div",{class:"row", style:"margin-top:10px;"},[
            el("button",{class:"btn ghost", onclick:()=>setAnchorFromDay(dayNo)},["Set from today's picks"]),
            el("button",{class:"btn ghost", onclick:()=>{ patch(s=>{s.anchor=null}); toast("Anchor cleared."); }},["Clear"])
          ])
        ]),
        el("div",{class:"paper"},[
          el("div",{class:"small"},["Quick Jump"]),
          el("div",{class:"row", style:"margin-top:10px;"},[
            el("button",{class:"btn", onclick:()=>nav("qadr")},["Laylatul Qadr Mode"]),
            el("button",{class:"btn", onclick:()=>nav("care")},["Low-Imaan Support"]),
            el("button",{class:"btn", onclick:()=>nav("vault")},["Vault"])
          ]),
          el("div",{class:"hr"}),
          el("div",{class:"small"},["Date"]),
          el("div",{style:"font-family: var(--serif); font-size: 14px; margin-top:6px;"},[fmtDateISO(new Date())])
        ])
      ])
    ])
  ]);

  return card;
}

function anchorText(state){
  if (!state.anchor) return "Choose one item to carry in your heart today.";
  const { type, label, ref } = state.anchor;
  if (type === "ayah") return `Ayah ${ref} — ${label}`;
  return `${label}`;
}

function setAnchorFromDay(dayNo){
  const state = getState();
  const d = state.days[dayNo];
  const picks = getDayPicks(dayNo, d.refreshCount || 0);
  patch(s=>{
    s.anchor = { type:"day", label: `Day ${dayNo}: ${picks.reminder.text}`, ref: `Day ${dayNo}` };
  });
  toast("Anchor set.");
}

function getDayPicks(dayNo, refresh){
  const i = (dayNo - 1 + refresh) % 30;
  return {
    ayah: BANKS.ayahRefs[i],
    name: BANKS.names[i],
    dua: BANKS.duaPrompts[i],
    ihsaan: BANKS.ihsaan[i],
    reminder: BANKS.reminders[i]
  };
}
