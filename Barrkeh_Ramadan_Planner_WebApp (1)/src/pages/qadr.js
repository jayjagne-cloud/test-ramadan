import { el, toast, clamp } from "../ui.js";
import { nav } from "../router.js";
import { getState, patch } from "../state.js";

export function renderQadr(){
  const state = getState();
  const nights = state.qadr.nights || {};
  const cur = clamp(parseInt(state.qadr.currentNight || "21",10) || 21, 21, 30);
  const night = nights[String(cur)] || { focus:"Tawbah", notes:"", tahajjudDone:false, presence:"Medium", letter:"" };

  const focusChips = ["Tawbah","Duʿā","Qur’an","Gratitude","Stillness"].map(f =>
    el("div",{class:"chip", role:"button", tabindex:"0", "aria-pressed": night.focus===f, onclick:()=>set("focus",f)},[f])
  );

  function set(field,val){
    patch(s=>{
      const k = String(cur);
      s.qadr.nights[k] = s.qadr.nights[k] || { focus:"Tawbah", notes:"", tahajjudDone:false, presence:"Medium", letter:"" };
      s.qadr.nights[k][field] = val;
      s.qadr.currentNight = cur;
    });
  }

  const nightPicker = el("select",{class:"input", style:"max-width: 180px;", onchange:(e)=>changeNight(e.target.value)}, 
    Array.from({length:10},(_,i)=>{
      const n = 21+i;
      return el("option",{value:String(n), selected:n===cur},[`Night ${n}`]);
    })
  );

  return el("div",{class:"card"},[
    el("div",{class:"hd"},[
      el("div",{class:"row"},[
        el("div",{class:"kicker"},[el("span",{class:"dot"}), "Laylatul Qadr Mode"]),
        el("div",{class:"spacer"}),
        nightPicker
      ]),
      el("h1",{},[`Night ${cur}`]),
      el("p",{},["A sacred space. Keep it simple. Keep it true."])
    ]),
    el("div",{class:"bd"},[
      el("div",{class:"row"},[
        el("button",{class:"btn ghost", onclick:()=>nav("home")},["Home"]),
        el("button",{class:"btn ghost", onclick:()=>nav("vault")},["Open Vault"]),
        el("div",{class:"spacer"}),
        el("button",{class:"btn", onclick:()=>nav(`day/${Math.max(1,cur-20)}`)},["Open matching Day"])
      ]),
      el("div",{class:"hr"}),
      el("div",{class:"paper"},[
        el("div",{class:"small"},["Tonight I’m focusing on…"]),
        el("div",{class:"chipset", style:"margin-top:10px;"}, focusChips),
        el("div",{class:"hr"}),
        el("div",{class:"row"},[
          el("label",{class:"small"},[
            el("input",{type:"checkbox", checked: !!night.tahajjudDone, onchange:(e)=>set("tahajjudDone", e.target.checked)}),
            " Tahajjud"
          ]),
          el("div",{class:"spacer"}),
          el("div",{class:"small"},["Presence"]),
        ]),
        el("div",{class:"chipset", style:"margin-top:8px;"}, ["Low","Medium","High"].map(p =>
          el("div",{class:"chip", role:"button", tabindex:"0", "aria-pressed": night.presence===p, onclick:()=>set("presence",p)},[p])
        )),
      ]),
      el("div",{class:"paper", style:"margin-top:14px;"},[
        el("div",{class:"small"},["If tonight is Laylatul Qadr… (a letter to Allah)"]),
        el("textarea",{value: night.letter || "", placeholder:"Ya Allah…", oninput:(e)=>set("letter", e.target.value)})
      ]),
      el("div",{class:"paper", style:"margin-top:14px;"},[
        el("div",{class:"small"},["Notes"]),
        el("textarea",{value: night.notes || "", placeholder:"Keep it private. Keep it real.", oninput:(e)=>set("notes", e.target.value)}),
        el("div",{class:"row", style:"margin-top:10px;"},[
          el("button",{class:"btn ghost", onclick:()=>{ toast("Saved."); }},["Done"])
        ])
      ]),
    ])
  ]);
}

function changeNight(n){
  patch(s=>{ s.qadr.currentNight = clamp(parseInt(n,10)||21,21,30); });
  nav("qadr");
}
