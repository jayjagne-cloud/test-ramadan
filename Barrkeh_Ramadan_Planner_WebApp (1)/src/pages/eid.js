import { el } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";

export function renderEid(){
  const state = getState();
  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "Eid"]),
      el("h1",{},["Eid Reflection"]),
      el("p",{},["No confetti here. Just gratitude, truth, and closure."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav("after-eid/1")},["Start 6 Days After"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"small"},["Prompts to sit with"]),
        el("div",{class:"small", style:"margin-top:10px; color: var(--ink-soft);"},[
          "• What changed in me?\n• What am I proud of?\n• What do I want Allah to preserve?\n• What do I want to keep private and keep pure?"
        ])
      ]),
      el("div",{class:"paper", style:"margin-top:14px;"},[
        el("div",{class:"small"},["Your reflection"]),
        el("textarea",{value: state.eid.reflection || "", placeholder:"Write what you want to remember.", oninput:(e)=>patch(s=>{s.eid.reflection=e.target.value;})})
      ])
    ])
  ]);
}
