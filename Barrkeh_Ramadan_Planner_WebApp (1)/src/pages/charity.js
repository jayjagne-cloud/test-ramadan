import { el, toast } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";

export function renderCharity(){
  const state = getState();
  const c = state.charity;

  const logItem = (item) => el("div",{class:"paper", style:"margin-bottom:10px;"},[
    el("div",{class:"row"},[
      el("div",{style:"font-family: var(--serif);"},[item.type]),
      el("div",{class:"spacer"}),
      el("div",{class:"small"},[new Date(item.date).toLocaleDateString()])
    ]),
    item.note ? el("div",{class:"small", style:"margin-top:8px; color: var(--ink-soft);"},[item.note]) : null
  ]);

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "Charity & Ihsaan"]),
      el("h1",{},["Sadaqah, service, softness"]),
      el("p",{},["Not everything is money. Not everything should be counted."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("div",{class:"spacer"}),
        el("label",{class:"small"},[
          el("input",{type:"checkbox", checked: c.hiddenTotals, onchange:(e)=>patch(s=>{s.charity.hiddenTotals=e.target.checked;})}),
          " Hidden totals"
        ])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"grid"},[
        el("div",{class:"paper"},[
          el("div",{class:"small"},["Money (optional)"]),
          el("div",{class:"row", style:"margin-top:10px;"},[
            el("input",{class:"input", type:"number", min:"0", step:"1", value: c.moneyTotal || 0, oninput:(e)=>patch(s=>{s.charity.moneyTotal = Number(e.target.value||0);})}),
          ]),
          el("div",{class:"small", style:"margin-top:10px;"},[
            c.hiddenTotals ? "Totals are hidden for privacy." : `Total: ${c.moneyTotal || 0}`
          ]),
          el("div",{class:"hr"}),
          el("div",{class:"small"},["Notes"]),
          el("textarea",{value: c.notes || "", placeholder:"Intentions, lessons, who you want to support…", oninput:(e)=>patch(s=>{s.charity.notes=e.target.value;})})
        ]),
        el("div",{class:"paper"},[
          el("div",{class:"small"},["Log an Ihsaan (non-financial)"]),
          el("div",{class:"row", style:"margin-top:10px;"},[
            el("select",{class:"input", id:"ihsType"},[
              opt("Kindness"),opt("Patience"),opt("Forgiveness"),opt("Service"),opt("Time"),opt("Quiet Duʿā"),opt("Other")
            ]),
          ]),
          el("div",{style:"margin-top:10px;"},[
            el("input",{class:"input", id:"ihsNote", placeholder:"One sentence. Keep it private if you want."})
          ]),
          el("div",{class:"row", style:"margin-top:10px;"},[
            el("button",{class:"btn", onclick:()=>addIhsaan()},["Add"])
          ]),
          el("div",{class:"hr"}),
          el("div",{class:"small"},["Recent log"]),
          ...(c.ihsaanLog || []).slice(0,6).map(logItem),
          (!c.ihsaanLog || c.ihsaanLog.length===0) ? el("div",{class:"small"},["No entries yet."]) : null
        ])
      ])
    ])
  ]);
}

function opt(t){ return el("option",{value:t},[t]); }

function addIhsaan(){
  const type = document.getElementById("ihsType")?.value || "Ihsaan";
  const note = document.getElementById("ihsNote")?.value || "";
  patch(s=>{
    s.charity.ihsaanLog.unshift({date: new Date().toISOString(), type, note});
  });
  const n = document.getElementById("ihsNote"); if (n) n.value="";
  toast("Logged.");
}
