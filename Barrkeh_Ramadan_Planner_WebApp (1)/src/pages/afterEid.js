import { el, clamp } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";
import { BANKS } from "../data/banks.js";

export function renderAfterEid(params){
  const n = clamp(parseInt(params?.[0] || "1",10) || 1, 1, 6);
  const state = getState();
  const theme = BANKS.afterEidThemes[String(n)];

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "6 Days After Eid"]),
      el("h1",{},[`Day ${n}: ${theme.title}`]),
      el("p",{},[theme.prompt])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("eid")},["Back to Eid"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav(`after-eid/${Math.max(1,n-1)}`)},["Prev"]),
        el("button",{class:"btn", onclick:()=>nav(`after-eid/${Math.min(6,n+1)}`)},["Next"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"small"},["Pull one saved item from your month (optional)"]),
        el("div",{class:"row", style:"margin-top:10px;"},[
          el("button",{class:"btn ghost", onclick:()=>nav("vault")},["Open Vault"])
        ])
      ]),
      el("div",{class:"paper", style:"margin-top:14px;"},[
        el("div",{class:"small"},["Your reflection"]),
        el("textarea",{value: state.afterEid[n].reflection || "", placeholder:"One paragraph. Or one line.", oninput:(e)=>patch(s=>{s.afterEid[n].reflection=e.target.value;})})
      ])
    ])
  ]);
}
