(() => {
const countries = {SA:"Saudi Arabia", AE:"UAE", OM:"Oman", QA:"Qatar"};
const keys = Object.keys(countries);
const byId = id => document.getElementById(id);
const listRows = [...document.querySelectorAll(".provider-list .provider")];
const marketKey = provider => keys.filter(key => provider.markets.some(market => market.country === key)).join("+");
const combinations = [...new Set(providers.map(marketKey))].sort((a,b) => a.split("+").length-b.split("+").length || a.localeCompare(b));
const sections = {map:byId("map"),countries:byId("countries"),messaging:byId("messaging")};

function button(label, action){
  const control = document.createElement("button");
  control.type = "button";
  control.textContent = label;
  control.setAttribute("aria-pressed","false");
  control.addEventListener("click",action);
  return control;
}
function choose(container,selected){
  container.querySelectorAll("button").forEach(control=>control.setAttribute("aria-pressed",String(control===selected)));
}
function providerList(members){
  const list = document.createElement("ul");
  list.className = "provider-list";
  members.forEach(provider => {
    const item = document.createElement("li");
    const control = listRows[providers.indexOf(provider)].cloneNode(true);
    control.addEventListener("click",()=> {
      listRows[providers.indexOf(provider)].click();
      document.getElementById("detail").addEventListener("close",()=>control.focus(),{once:true});
    });
    item.append(control);
    list.append(item);
  });
  return list;
}
function showCountry(control,title,members){
  choose(document.querySelector(".country-layout"),control);
  byId("country-results-title").textContent=title+" · "+members.length;
  byId("country-results").replaceChildren(providerList(members));
}
document.querySelectorAll("[data-country]").forEach(control=>{
  const key=control.dataset.country;
  const members=providers.filter(provider=>provider.markets.some(market=>market.country===key));
  const label=document.createElement("span");
  label.textContent=countries[key]+" · "+members.length;
  control.append(label);
  control.addEventListener("click",()=>showCountry(control,countries[key],members));
});
const exact=byId("combinations");
exact.className="choices";
combinations.forEach(key=>{
  const members=providers.filter(provider=>marketKey(provider)===key);
  const title=key.split("+").map(country=>countries[country]).join(" + ");
  const control=button(title+" · "+members.length,()=>showCountry(control,title+" only",members));
  exact.append(control);
});
const junction = document.querySelector(".venn");
for (const [key,title,position] of [
  ["SA+AE","Saudi Arabia + UAE","top-overlap"],
  ["SA+AE+OM+QA","All four countries","center-overlap"]
]){
  const members=providers.filter(provider=>marketKey(provider)===key);
  const control=button(String(members.length),()=>showCountry(control,title+" only",members));
  control.className="overlap "+position;
  control.setAttribute("aria-label",title+" only, "+members.length+" providers");
  junction.append(control);
}
document.querySelector("[data-country=SA]").click();

const themes = {
  "Live production visibility":["IIoT Solutions","ITGLOBAL.COM / SimpleOne","Qais / Smart Qore","Proficy / Velotic","Quantum International Saudi","SSM Infotech"],
  "Quality, traceability and control":["Yokogawa","AspenTech","Honeywell","Rockwell Automation","Softwiro"],
  "Multi-site standards and flexible software":["AVEVA","Siemens Digital Industries Software","Tulip Interfaces","Sepasoft","SAP"],
  "Integration and local support":["Avanceon","Clarien Solutions","Control Shift","Controware","DAMAJ","Datacube","FAST O&M","IIT Oman","Qubris","Techanic Infotech","Trutech","XSAT FZE"]
};
const editorial = {
  "AVEVA":["Blog","Standardizing manufacturing across sites","https://www.aveva.com/en/perspectives/blog/aveva-manufacturing-execution-system-2023-introduces-an-enterprise-mes-architecture-that-helps-standardize-multi-site-operations/","Use a shared MES setup to standardize and roll out production processes across plants."],
  "Siemens Digital Industries Software":["Blog","Why innovation in MES is no longer optional","https://blogs.sw.siemens.com/opcenter/the-future-of-manufacturing-why-innovation-in-mes-is-no-longer-optional/","Modernize MES as manufacturing needs change, with greater flexibility and better use of production data."],
  "Tulip Interfaces":["Press release","Qatar Development Bank and Tulip partnership","https://tulip.co/press/tulip-interfaces-and-qatar-development-bank-partner-to-advance-digital-transformation-in-manufacturing/","Help smaller manufacturers experiment with adaptable digital production tools through Factory One."],
  "Yokogawa":["Press release","OpreX Batch MES launch","https://www.yokogawa.com/news/press-releases/2024/2024-10-28-01/","Guide operators through batch production and monitor process status in specialty and fine chemicals."],
  "Sepasoft":["Product announcement","MES Platform 4.0 updates","https://www.sepasoft.com/sepasoft-news/mes-4-0/","Modernize Ignition-based production tracking and execution with the next version of Sepasoft’s MES platform."],
  "Techanic Infotech":["Blog","UAE custom MES development guide","https://www.techanicinfotech.ae/blog/custom-manufacturing-execution-system-software-development-in-uae","Build execution workflows around the factory’s existing systems and operating needs."]
};
function showTheme(name, selected){
  choose(byId("themes"),selected);
  const output=byId("message-results");
  const heading=document.createElement("h3");
  heading.textContent=name;
  const list=document.createElement("ul");
  list.className="message-list";
  const members=themes[name].map(name=>providers.find(provider=>provider.name===name));
  for (const provider of [...members.filter(p=>editorial[p.name]),...members.filter(p=>!editorial[p.name])]){
    const article=document.createElement("li");
    const source=editorial[provider.name]||["Other public source",provider.content.title,provider.content.url,provider.message];
    const label=document.createElement("strong");
    label.textContent=provider.name;
    const summary=document.createElement("p");
    summary.textContent=source[3];
    const link=document.createElement("a");
    link.textContent=source[0]+" · "+source[1];
    link.href=source[2];
    link.target="_blank";
    link.rel="noopener";
    article.append(label,summary,link);
    list.append(article);
  }
  output.replaceChildren(heading,list);
}
const themeControls=byId("themes");
themeControls.className="choices";
Object.entries(themes).forEach(([name,members])=>{
  const control=button(name+" · "+members.length,()=>showTheme(name,control));
  themeControls.append(control);
});
themeControls.querySelector("button").click();

sections.method=byId("method");
const views=[...document.querySelectorAll("[data-view]")];
views.forEach(control=>control.addEventListener("click",()=>{
  choose(control.parentElement,control);
  for (const [name,section] of Object.entries(sections)) section.hidden=name!==control.dataset.view;
}));
})();

const revenue = byId("revenue");
sections.revenue = revenue;
const bandBox = byId("revenue-bands");
const revenueResults = byId("revenue-results");
const bands = ["Large parent group", "Revenue undisclosed"];
function showRevenue(band, control) {
  choose(bandBox, control);
  const members = providers.filter(provider => provider.revenueBand === band);
  const list = document.createElement("ul");
  list.className = "message-list";
  members.forEach(provider => {
    const item = document.createElement("li");
    const heading = document.createElement("strong");
    heading.textContent = provider.name;
    const entity = document.createElement("p");
    entity.textContent = provider.revenueEntity + " · " + provider.revenueDisclosure;
    const basis = document.createElement("small");
    basis.textContent = provider.revenueEvidence + " · " + provider.role;
    item.append(heading, entity, basis);
    if (provider.revenueSource) {
      const source = document.createElement("a");
      source.href = provider.revenueSource;
      source.target = "_blank";
      source.rel = "noopener";
      source.textContent = "Annual report or company source";
      item.append(source);
    }
    list.append(item);
  });
  const title = document.createElement("h3");
  title.textContent = band + " · " + members.length;
  revenueResults.replaceChildren(title, list);
}
bands.forEach(band => {
  const control = button(band, () => showRevenue(band, control));
  bandBox.append(control);
});
showRevenue("Large parent group", bandBox.querySelector("button"));
