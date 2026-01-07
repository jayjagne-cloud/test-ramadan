import { parseRoute, nav } from "./router.js";
import { el } from "./ui.js";
import { loadState } from "./state.js";

import { renderHome } from "./pages/home.js";
import { renderDay } from "./pages/day.js";
import { renderWeek } from "./pages/week.js";
import { renderCharity } from "./pages/charity.js";
import { renderQadr } from "./pages/qadr.js";
import { renderCare } from "./pages/care.js";
import { renderEid } from "./pages/eid.js";
import { renderAfterEid } from "./pages/afterEid.js";
import { renderVault } from "./pages/vault.js";
import { renderTimeline } from "./pages/timeline.js";
import { renderSettings } from "./pages/settings.js";

const app = document.getElementById("app");

function Topbar(active){
  const link = (path, label) => el("a",{class:`pill ${active===path?'active':''}`, href:`#/${path}`},[label]);

  return el("div",{class:"topbar"},[
    el("div",{class:"topbar-inner"},[
      el("div",{class:"brand", onclick:()=>nav("home"), style:"cursor:pointer;"},[
        el("img",{src:"public/assets/logo.svg", alt:"Barrkeh logo"}),
        el("div",{class:"title"},[
          el("strong",{},["Barrkeh DigiProducts"]),
          el("span",{},["Ramadan Planner"])
        ])
      ]),
      el("div",{class:"nav"},[
        link("home","Home"),
        link("day/1","Daily"),
        link("week/1","Weekly"),
        link("charity","Charity"),
        link("qadr","Qadr"),
        link("vault","Vault"),
        link("timeline","Timeline"),
        link("settings","Settings"),
      ])
    ])
  ]);
}

function Footerbar(){
  return el("div",{class:"footerbar"},[
    el("div",{class:"footerbar-inner"},[
      el("div",{class:"hint"},["Autosave is on. Export a backup anytime in Settings."]),
      el("div",{class:"spacer"}),
      el("a",{class:"pill", href:"#/care"},["Need a reset?"])
    ])
  ]);
}

function render(){
  const { route, params } = parseRoute(location.hash);
  const active = route === "day" ? "day/1" : (route === "week" ? "week/1" : route);

  app.innerHTML = "";
  app.appendChild(Topbar(active));

  const container = el("div",{class:"container"});
  let page;

  switch(route){
    case "home": page = renderHome(); break;
    case "day": page = renderDay(params); break;
    case "week": page = renderWeek(params); break;
    case "charity": page = renderCharity(); break;
    case "qadr": page = renderQadr(); break;
    case "care": page = renderCare(); break;
    case "eid": page = renderEid(); break;
    case "after-eid": page = renderAfterEid(params); break;
    case "vault": page = renderVault(); break;
    case "timeline": page = renderTimeline(); break;
    case "settings": page = renderSettings(); break;
    default: page = renderHome(); break;
  }

  container.appendChild(page);
  app.appendChild(container);
  app.appendChild(Footerbar());
}

async function boot(){
  await loadState();

  if ("serviceWorker" in navigator) {
    try { await navigator.serviceWorker.register("./sw.js"); } catch(e) {}
  }

  window.addEventListener("hashchange", render);
  if (!location.hash) location.hash = "#/home";
  render();
}

boot();
