const DATA_URL = "data/competitions.json";
const grid = document.getElementById("competitionGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const marketFilter = document.getElementById("marketFilter");
const organiserFilter = document.getElementById("organiserFilter");
const statusFilter = document.getElementById("statusFilter");
const resultCount = document.getElementById("resultCount");
const resultsLabel = document.getElementById("resultsLabel");
let competitions = [];

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const validDate = value => value && !Number.isNaN(Date.parse(value));
const formatDate = value => validDate(value) ? new Date(value + "T12:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"}) : "Not specified";
const isFuture = value => validDate(value) && new Date(value + "T23:59:59") >= new Date();

function passesHardRules(item) {
  // Fail closed: a listing must explicitly confirm every eligibility requirement.
  return item.verifiedOrganiser === true &&
    item.officialAnnouncement === true &&
    item.formalCompetition === true &&
    item.freeEntry === true &&
    item.noDeposit === true &&
    item.noPurchase === true &&
    item.noSubscription === true &&
    item.demoOnly === true &&
    item.noFundedLiveAccount === true &&
    item.rulesPublished === true &&
    item.sourceUrl && item.registrationUrl &&
    ["Prop firm","Exchange"].includes(item.organiserType);
}
function getStatus(item) {
  if (item.registrationStatus === "Upcoming") return "Upcoming";
  return "Open";
}
function filteredItems() {
  const q = searchInput.value.trim().toLowerCase();
  return competitions.filter(item => {
    const text = [item.title,item.organiser,item.market,item.description,item.organiserType].join(" ").toLowerCase();
    return (!q || text.includes(q)) &&
      (marketFilter.value === "all" || item.market === marketFilter.value) &&
      (organiserFilter.value === "all" || item.organiserType === organiserFilter.value) &&
      (statusFilter.value === "all" || getStatus(item) === statusFilter.value);
  }).sort((a,b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"));
}
function render() {
  const items = filteredItems();
  resultCount.textContent = items.length;
  resultsLabel.textContent = items.length ? `Showing ${items.length} qualifying competition${items.length===1?"":"s"}` : "No competitions match these filters";
  grid.innerHTML = items.map((item,index) => `
    <article class="competition-card">
      <div class="card-topline"><span class="organiser-type">${escapeHTML(item.organiserType)}</span><span class="status-pill ${getStatus(item)==="Upcoming"?"upcoming":""}">${getStatus(item)==="Open"?"Registration open":"Upcoming"}</span></div>
      <h3>${escapeHTML(item.title)}</h3><div class="organiser-name">${escapeHTML(item.organiser)}</div>
      <div class="card-tags"><span class="card-tag">${escapeHTML(item.market)}</span><span class="card-tag">Demo / simulated</span><span class="card-tag">$0 entry</span></div>
      <div class="card-bottom"><span class="deadline">${item.deadline ? `Deadline · ${formatDate(item.deadline)}` : "Check official dates"}</span><button class="details-button" data-index="${index}">View details ↗</button></div>
    </article>`).join("");
  emptyState.classList.toggle("visible",items.length===0);
  grid.style.display = items.length ? "grid" : "none";
  grid.querySelectorAll(".details-button").forEach(button => button.addEventListener("click",() => openDetails(items[Number(button.dataset.index)])));
}
function openDetails(item) {
  const fields = [
    ["Organiser",item.organiser],["Competition type",item.organiserType],["Market",item.market],
    ["Registration deadline",formatDate(item.deadline)],["Competition dates",item.startDate||item.endDate ? `${formatDate(item.startDate)} – ${formatDate(item.endDate)}` : "See official rules"],
    ["Entry cost","Free — verified"],["Deposit required","No"],["Trading environment","Demo / simulated only"],
    ["Funded live account required","No"],["Prize",item.prize || "See official rules"],["Eligibility",item.eligibility || "See official rules"]
  ];
  document.getElementById("dialogContent").innerHTML = `
    <div class="eyebrow dark-eyebrow">VERIFIED COMPETITION</div><h2>${escapeHTML(item.title)}</h2>
    <div class="dialog-meta">${escapeHTML(item.organiser)} · Last checked ${formatDate(item.lastVerified)}</div>
    <div class="detail-list">${fields.map(([label,value])=>`<div class="detail-field"><small>${escapeHTML(label)}</small><b>${escapeHTML(value || "Not specified")}</b></div>`).join("")}</div>
    <p class="dialog-rules">${escapeHTML(item.description || "")}</p>
    <p class="dialog-rules"><b>Verification note:</b> We list this event only after checking the organiser's official information against our published eligibility rules. Recheck the official rules before registering; organisers can change event terms.</p>
    <a class="dialog-source" href="${escapeHTML(item.registrationUrl)}" target="_blank" rel="noopener noreferrer">Visit official registration page ↗</a>
    <p class="dialog-rules"><a href="${escapeHTML(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">View original announcement</a></p>`;
  document.getElementById("detailDialog").showModal();
}
function resetFilters() {
  searchInput.value="";marketFilter.value="all";organiserFilter.value="all";statusFilter.value="all";render();
}
[searchInput,marketFilter,organiserFilter,statusFilter].forEach(el=>el.addEventListener(el===searchInput?"input":"change",render));
document.getElementById("resetFilters").addEventListener("click",resetFilters);
document.getElementById("clearEmptyFilters").addEventListener("click",resetFilters);
document.getElementById("closeDialog").addEventListener("click",()=>document.getElementById("detailDialog").close());
document.getElementById("detailDialog").addEventListener("click",event=>{if(event.target.id==="detailDialog")event.target.close();});
document.getElementById("year").textContent=new Date().getFullYear();
const menuToggle=document.getElementById("menuToggle");
menuToggle.addEventListener("click",()=>{const nav=document.querySelector(".desktop-nav");const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelector(".desktop-nav").classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));

fetch(DATA_URL).then(response=>{if(!response.ok)throw new Error("Could not load competition data");return response.json();})
.then(data=>{
  competitions = Array.isArray(data) ? data.filter(passesHardRules).filter(item => {
    // Expired competitions stay out of the active directory.
    return !item.deadline || isFuture(item.deadline);
  }) : [];
  render();
}).catch(error=>{
  console.error(error);
  competitions=[];
  render();
  resultsLabel.textContent="Competition data could not be loaded. Please refresh.";
});
