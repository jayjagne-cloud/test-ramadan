import { el, toast } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch, saveNow } from "../state.js";
import { defaultState } from "../storage/model.js";

export function renderSettings(){
  const state = getState();

  async function doExport(){
    const blob = new Blob([JSON.stringify(state, null, 2)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "barrkeh-ramadan-backup.json";
    a.click();
    toast("Exported.");
  }

  async function doImport(file){
    const text = await file.text();
    const data = JSON.parse(text);
    patch(s=>{
      Object.assign(s, data);
    });
    await saveNow();
    toast("Imported.");
    nav("home");
  }

  function resetAll(){
    if (!confirm("Reset everything? This cannot be undone.")) return;
    patch(s=>{
      const fresh = defaultState();
      Object.keys(s).forEach(k=>delete s[k]);
      Object.assign(s, fresh);
    });
    toast("Reset.");
    nav("home");
  }

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "Settings"]),
      el("h1",{},["Backup & Intention"]),
      el("p",{},["Your data stays on your device unless you export it."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:doExport},["Export backup"]),
        el("label",{class:"btn ghost", style:"cursor:pointer;"},[
          "Import backup",
          el("input",{type:"file", accept:"application/json", style:"display:none;", onchange:(e)=>e.target.files?.[0] && doImport(e.target.files[0])})
        ])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"small"},["Your Ramadan intention"]),
        el("textarea",{value: state.intention?.why || "", placeholder:"Ya Allah…", oninput:(e)=>patch(s=>{ s.intention.why = e.target.value; s.intention.updatedAt = new Date().toISOString(); })}),
        el("div",{class:"small", style:"margin-top:10px;"},[`Updated: ${new Date(state.intention.updatedAt).toLocaleString()}`])
      ]),
      el("div",{class:"paper", style:"margin-top:14px;"},[
        el("div",{class:"small"},["Reset controls"]),
        el("div",{class:"row", style:"margin-top:10px;"},[
          el("button",{class:"btn danger", onclick:resetAll},["Reset all data"])
        ]),
        el("div",{class:"small", style:"margin-top:10px;"},["Use this only if you want a completely fresh start."])
      ])
    ])
  ]);
}
