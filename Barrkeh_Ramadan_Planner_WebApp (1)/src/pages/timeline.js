import { el } from "../ui.js";
import { nav } from "../router.js";
import { getState } from "../state.js";

export function renderTimeline(){
  const state = getState();
  const days = Object.keys(state.days).map(n=>parseInt(n,10)).sort((a,b)=>a-b);

  const row = (d) => {
    const day = state.days[d];
    const mood = day.mood ? day.mood : "—";
    const salahDone = Object.values(day.salah).filter(x=>x.done).length;
    const flags = [
      day.quranTouch ? "Qur’an" : null,
      day.dhikr ? "Dhikr" : null,
      day.tawbah ? "Tawbah" : null,
      day.charity ? "Charity" : null
    ].filter(Boolean);

    return el("div",{class:"paper", style:"margin-bottom:10px; cursor:pointer;", onclick:()=>nav(`day/${d}`)},[
      el("div",{class:"row"},[
        el("div",{style:"font-family: var(--serif);"},[`Day ${d}`]),
        el("div",{class:"spacer"}),
        el("div",{class:"small"},[`Salah: ${salahDone}/5`])
      ]),
      el("div",{class:"row", style:"margin-top:8px;"},[
        el("div",{class:"badge"},[`Mood: ${mood}`]),
        ...flags.map(f=> el("div",{class:"badge"},[f]))
      ])
    ]);
  };

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "Timeline"]),
      el("h1",{},["Your Ramadan story"]),
      el("p",{},["Tap any day to revisit it."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("button",{class:"btn ghost", onclick:()=>nav("vault")},["Vault"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav("settings")},["Backup"])
      ]),
      el("div",{class:"hr"}),
      ...days.map(row)
    ])
  ]);
}
