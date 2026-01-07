import { el, clamp, toast } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";
import { BANKS } from "../data/banks.js";

export function renderWeek(params){
  const w = clamp(parseInt(params?.[0] || "1",10) || 1, 1, 4);
  const state = getState();
  const theme = BANKS.weeklyThemes[String(w)];

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), `Week ${w} Reflection`]),
      el("h1",{},[theme.title]),
      el("p",{},[theme.prompt])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav(`week/${Math.max(1,w-1)}`)},["Prev"]),
        el("button",{class:"btn", onclick:()=>nav(`week/${Math.min(4,w+1)}`)},["Next"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"small"},["Your reflection"]),
        el("textarea",{value: state.weeks[w].reflection || "", placeholder:"Write what you noticed. Keep it honest.", oninput:(e)=>patch(s=>{s.weeks[w].reflection=e.target.value;})})
      ])
    ])
  ]);
}
