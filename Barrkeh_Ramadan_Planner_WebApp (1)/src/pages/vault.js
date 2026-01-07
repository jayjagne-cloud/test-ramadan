import { el, toast } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";

const BUCKETS = [
  ["ayat","Ayah Vault"],
  ["names","Names Vault"],
  ["duas","Duʿā Vault"],
  ["nuur","Nuur Vault"],
  ["repentance","Repentance Notes"]
];

export function renderVault(){
  const state = getState();
  const active = state.vault.active || "duas";
  const q = (state.vault.query || "").toLowerCase();

  const items = (state.vault[active] || []).filter(it => {
    const t = `${it.ref||""} ${it.note||""} ${(it.tags||[]).join(" ")}`.toLowerCase();
    return !q || t.includes(q);
  });

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"kicker"},[el("span",{class:"dot"}), "Vault"]),
      el("h1",{},["Saved items"]),
      el("p",{},["Collect what you don’t want to forget. Search anytime."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("button",{class:"btn ghost", onclick:()=>nav("timeline")},["Timeline"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav("settings")},["Export / Backup"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"small"},["Vault sections"]),
        el("div",{class:"chipset", style:"margin-top:10px;"}, BUCKETS.map(([k,label]) =>
          el("div",{class:"chip", role:"button", tabindex:"0", "aria-pressed": active===k, onclick:()=>setActive(k)},[label])
        )),
        el("div",{class:"hr"}),
        el("input",{class:"input", placeholder:"Search…", value: state.vault.query || "", oninput:(e)=>patch(s=>{s.vault.query=e.target.value;})})
      ]),
      el("div",{style:"margin-top:14px;"},[
        ...items.slice(0,50).map(renderItem(active)),
        items.length===0 ? el("div",{class:"small"},["Nothing saved yet."]) : null,
        items.length>50 ? el("div",{class:"small"},["Showing first 50 results. Narrow your search to see more."]) : null
      ])
    ])
  ]);
}

function setActive(k){
  patch(s=>{ s.vault.active = k; });
}

function renderItem(bucket){
  return (it) => el("div",{class:"paper", style:"margin-bottom:10px;"},[
    el("div",{class:"row"},[
      el("div",{style:"font-family: var(--serif);"},[it.ref || "Saved item"]),
      el("div",{class:"spacer"}),
      el("div",{class:"small"},[new Date(it.date).toLocaleDateString()])
    ]),
    it.note ? el("div",{class:"small", style:"margin-top:8px; color: var(--ink-soft); white-space: pre-wrap;"},[it.note]) : null,
    it.tags?.length ? el("div",{class:"row tight", style:"margin-top:10px;"}, it.tags.slice(0,6).map(t=> el("div",{class:"badge", style:"font-size:11px;"},[t]))) : null,
    el("div",{class:"row", style:"margin-top:10px;"},[
      el("button",{class:"btn ghost", onclick:()=>setAnchor(it, bucket)},["Set as Anchor"]),
      el("button",{class:"btn danger", onclick:()=>remove(it.id, bucket)},["Delete"])
    ])
  ]);
}

function setAnchor(item, bucket){
  patch(s=>{
    s.anchor = { type: bucket, label: item.note ? item.note.slice(0,120) : item.ref, ref: item.ref };
  });
  toast("Anchor set.");
}

function remove(id, bucket){
  patch(s=>{
    s.vault[bucket] = (s.vault[bucket] || []).filter(x=>x.id!==id);
  });
  toast("Deleted.");
}
