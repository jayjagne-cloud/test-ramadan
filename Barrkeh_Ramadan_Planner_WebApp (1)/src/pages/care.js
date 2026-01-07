import { el, toast } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";
import { BANKS } from "../data/banks.js";

export function renderCare(){
  const state = getState();
  const feeling = state.care.lastFeeling || "Overwhelmed";
  const block = BANKS.careMap[feeling] || BANKS.careMap["Overwhelmed"];

  const feelings = Object.keys(BANKS.careMap);

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "Support"]),
      el("h1",{},["Low-Imaan Space"]),
      el("p",{},["A gentle reset. Not a lecture. Not pressure."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav("settings")},["Return to Intention"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"small"},["How are you feeling?"]),
        el("div",{class:"chipset", style:"margin-top:10px;"}, feelings.map(f =>
          el("div",{class:"chip", role:"button", tabindex:"0", "aria-pressed": feeling===f, onclick:()=>setFeeling(f)},[f])
        )),
        el("div",{class:"hr"}),
        el("div",{style:"font-family: var(--serif); font-size: 16px; line-height:1.6;"},[block.rem]),
        el("div",{class:"small", style:"margin-top:10px; color: var(--ink-soft);"},[`Duʿā: ${block.dua}`]),
        el("div",{class:"small", style:"margin-top:8px; color: var(--ink-soft);"},[`One small step: ${block.step}`])
      ]),
      el("div",{class:"paper", style:"margin-top:14px;"},[
        el("div",{class:"small"},["Notes"]),
        el("textarea",{value: state.care.notes || "", placeholder:"If you want. One line is enough.", oninput:(e)=>patch(s=>{s.care.notes=e.target.value;})})
      ])
    ])
  ]);
}

function setFeeling(f){
  patch(s=>{ s.care.lastFeeling = f; });
  toast("Updated.");
}
