import { el, toast, clamp } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";
import { BANKS } from "../data/banks.js";

function picksFor(dayNo, refreshCount){
  const i = (dayNo - 1 + (refreshCount||0)) % 30;
  return {
    ayah: BANKS.ayahRefs[i],
    name: BANKS.names[i],
    dua: BANKS.duaPrompts[i],
    ihsaan: BANKS.ihsaan[i],
    reminder: BANKS.reminders[i]
  };
}

export function renderDay(params){
  const dayNo = clamp(parseInt(params?.[0] || "1", 10) || 1, 1, 30);
  const state = getState();
  const day = state.days[dayNo];
  const picks = picksFor(dayNo, day.refreshCount);

  // Remember last viewed
  patch(s => { s.meta.lastDayViewed = dayNo; }, {silent:true});

  const dayPicker = el("select",{class:"input", style:"max-width: 160px;", onchange:(e)=>nav(`day/${e.target.value}`)}, 
    Array.from({length:30}, (_,i)=> {
      const v = String(i+1);
      return el("option",{value:v, selected:(i+1)===dayNo},[`Day ${v}`]);
    })
  );

  const presence = (name, val) => el("div",{class:"chipset"}, ["Low","Medium","High"].map(p =>
    el("div",{class:"chip", role:"button", tabindex:"0", "aria-pressed": (val===p), onclick:()=>setPresence(name,p)},[p])
  ));

  function setPresence(prayer, p){
    patch(s=>{ s.days[dayNo].salah[prayer].presence = p; });
  }
  function setSalahDone(prayer, done){
    patch(s=>{ s.days[dayNo].salah[prayer].done = done; });
  }

  const card = el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"row"},[
        el("div",{class:"kicker"},[el("span",{class:"dot"}), `Day ${dayNo} of 30`]),
        el("div",{class:"spacer"}),
        dayPicker
      ]),
      el("h1",{},["Daily Barakah"]),
      el("p",{},["Soft structure. Real presence. Nothing here is meant to shame you."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>refresh(dayNo)},["Refresh today’s picks"]),
        el("button",{class:"btn", onclick:()=>saveAllToVault(dayNo)},["Save picks to Vault"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"grid"},[
        el("div",{},[
          block("Ayah of the Day", `Ayah ${picks.ayah.ref}`, picks.ayah.theme, ()=>saveVault("ayat", {ref:picks.ayah.ref, note:"", tags:["daily"]})),
          block("Name of Allah", picks.name.name, picks.name.meaning, ()=>saveVault("names", {ref:picks.name.name, note:picks.name.meaning, tags:["daily"]})),
          block("Duʿā Prompt", "", picks.dua.text, ()=>saveVault("duas", {ref:"Duʿā Prompt", note:picks.dua.text, tags:["daily"]})),
          block("Ihsaan (Today’s good deed)", "", picks.ihsaan.text, ()=>saveVault("nuur", {ref:"Ihsaan", note:picks.ihsaan.text, tags:["ihsaan"]})),
          el("div",{class:"paper", style:"margin-top:14px;"},[
            el("div",{class:"small"},["Mood check-in (one word is enough)"]),
            el("input",{class:"input", value: day.mood || "", placeholder:"e.g., Calm, Tired, Hopeful…", oninput:(e)=>patch(s=>{s.days[dayNo].mood=e.target.value;})}),
            el("div",{class:"hr"}),
            el("div",{class:"small"},["Notes"]),
            el("textarea",{value: day.notes || "", placeholder:"What do you want Allah to know about today?", oninput:(e)=>patch(s=>{s.days[dayNo].notes=e.target.value;})})
          ])
        ]),
        el("div",{},[
          el("div",{class:"paper"},[
            el("div",{class:"small"},["Today’s reminder"]),
            el("div",{style:"margin-top:8px; font-family: var(--serif); font-size: 14.5px; line-height:1.6;"},[picks.reminder.text]),
            el("div",{class:"row", style:"margin-top:10px;"},[
              el("button",{class:"btn ghost", onclick:()=>{ patch(s=>{ s.anchor={type:"reminder", label:picks.reminder.text, ref:`Day ${dayNo}`}; }); toast("Set as anchor."); }},["Set as Anchor"])
            ])
          ]),
          el("div",{class:"paper", style:"margin-top:14px;"},[
            el("div",{class:"small"},["Presence-based trackers"]),
            toggleRow("Qur’an touch (even 1 ayah)", day.quranTouch, (v)=>patch(s=>{s.days[dayNo].quranTouch=v;})),
            toggleRow("Dhikr moment", day.dhikr, (v)=>patch(s=>{s.days[dayNo].dhikr=v;})),
            toggleRow("Tawbah today", day.tawbah, (v)=>patch(s=>{s.days[dayNo].tawbah=v;})),
            toggleRow("Charity/Ihsaan today", day.charity, (v)=>patch(s=>{s.days[dayNo].charity=v;})),
          ]),
          el("div",{class:"paper", style:"margin-top:14px;"},[
            el("div",{class:"small"},["Salah tracker"]),
            ...["Fajr","Dhuhr","Asr","Maghrib","Isha"].map(pr => 
              el("div",{style:"padding:10px 0; border-bottom: 1px solid rgba(246,241,226,0.08);"},[
                el("div",{class:"row"},[
                  el("div",{style:"font-family: var(--serif);"},[pr]),
                  el("div",{class:"spacer"}),
                  el("label",{class:"small"},[
                    el("input",{type:"checkbox", checked: day.salah[pr].done, onchange:(e)=>setSalahDone(pr, e.target.checked)}),
                    " Prayed"
                  ])
                ]),
                el("div",{style:"margin-top:8px;"},[
                  el("div",{class:"small"},["Presence"]),
                  presence(pr, day.salah[pr].presence)
                ])
              ])
            )
          ])
        ])
      ])
    ])
  ]);

  return card;
}

function block(title, heading, body, onSave){
  return el("div",{class:"paper", style:"margin-bottom:14px;"},[
    el("div",{class:"small"},[title]),
    heading ? el("div",{style:"margin-top:6px; font-family: var(--serif); font-size: 16px;"},[heading]) : null,
    el("div",{style:"margin-top:8px; font-size: 14px; line-height: 1.6; color: var(--ink-soft);"},[body]),
    el("div",{class:"row", style:"margin-top:10px;"},[
      el("button",{class:"btn ghost", onclick:onSave},["Save to Vault"])
    ])
  ]);
}

function toggleRow(label, val, onChange){
  return el("div",{class:"row", style:"padding: 10px 0; border-bottom: 1px solid rgba(246,241,226,0.08);"},[
    el("div",{class:"small", style:"color: var(--ink-soft);"},[label]),
    el("div",{class:"spacer"}),
    el("label",{class:"small"},[
      el("input",{type:"checkbox", checked: !!val, onchange:(e)=>onChange(e.target.checked)}),
      " yes"
    ])
  ]);
}

function refresh(dayNo){
  patch(s=>{ s.days[dayNo].refreshCount = (s.days[dayNo].refreshCount||0) + 1; });
  toast("Refreshed.");
}

function saveVault(bucket, payload){
  patch(s=>{
    const id = `${bucket}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    s.vault[bucket].unshift({
      id,
      ...payload,
      date: new Date().toISOString()
    });
  });
  toast("Saved.");
}

function saveAllToVault(dayNo){
  const state = getState();
  const day = state.days[dayNo];
  const picks = picksFor(dayNo, day.refreshCount);
  saveVault("ayat", {ref:picks.ayah.ref, note:picks.ayah.theme, tags:["day",`day${dayNo}`]});
  saveVault("names", {ref:picks.name.name, note:picks.name.meaning, tags:["day",`day${dayNo}`]});
  saveVault("duas", {ref:"Duʿā Prompt", note:picks.dua.text, tags:["day",`day${dayNo}`]});
  saveVault("nuur", {ref:"Ihsaan", note:picks.ihsaan.text, tags:["day",`day${dayNo}`]});
  toast("Saved picks to Vault.");
}
