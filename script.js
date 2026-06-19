const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const icons = {
  layout: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  briefcase: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4V2h8v2M3 10h18M10 14h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/>', settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-3v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.12-2.12.06-.06A1.7 1.7 0 0 0 7 15.7a1.7 1.7 0 0 0-1.55-1H5v-3h.45A1.7 1.7 0 0 0 7 10.7a1.7 1.7 0 0 0-.34-1.88L6.6 8.76l2.12-2.12.06.06A1.7 1.7 0 0 0 10.66 7a1.7 1.7 0 0 0 1-1.55V5h3v.45a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.12 2.12-.06.06A1.7 1.7 0 0 0 19.3 10.7a1.7 1.7 0 0 0 1.55 1H21v3h-.09A1.7 1.7 0 0 0 19.4 15Z"/>',
  more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>', bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  sparkles:'<path d="m12 3-1.8 5.2L5 10l5.2 1.8L12 17l1.8-5.2L19 10l-5.2-1.8ZM5 19l.7 1.3L7 21l-1.3.7L5 23l-.7-1.3L3 21l1.3-.7ZM19 2l.7 1.3L21 4l-1.3.7L19 6l-.7-1.3L17 4l1.3-.7Z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  clipboard:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  check:'<path d="m20 6-11 11-5-5"/>', 'arrow-left':'<path d="m15 18-6-6 6-6"/><path d="M9 12h12"/>', copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>', mail:'<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="m22 6-10 7L2 6"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z"/>',
  location:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>', link:'<path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"/>',
  'arrow-right':'<path d="M5 12h14M13 6l6 6-6 6"/>'
};

const demoResume = `PRIYA SHARMA
Senior Product Designer
Bengaluru, India | +91 98765 43210 | priya.sharma@email.com
linkedin.com/in/priyasharma | priyasharma.design

PROFESSIONAL SUMMARY
Product designer with 7+ years of experience creating thoughtful, research-driven digital experiences for B2B SaaS and consumer products. Skilled at turning complex workflows into intuitive interfaces and partnering with cross-functional teams from discovery to delivery.

EXPERIENCE
Senior Product Designer | Orbit Labs | Bengaluru, India
Jan 2022 - Present
- Lead product design for an enterprise analytics suite used by 18,000+ weekly active users.
- Built a scalable design system that reduced design-to-development time by 32%.
- Partner with product, engineering, and research teams across discovery and delivery.

Product Designer | Fincraft Technologies | Hyderabad, India
Jun 2019 - Dec 2021
- Redesigned onboarding journeys, increasing successful activation by 24%.
- Conducted user research, usability testing, and stakeholder workshops.
- Mentored 3 junior designers and introduced a structured critique practice.

UX Designer | Pixel & Co. | Mumbai, India
Aug 2017 - May 2019
- Created responsive web and mobile experiences for fintech and retail clients.
- Delivered wireframes, prototypes, and accessibility-focused interface specs.

EDUCATION
Bachelor of Design, Interaction Design | National Institute of Design | 2017

SKILLS
Product Strategy, User Research, UX Design, UI Design, Figma, Prototyping, Design Systems, Wireframing, Usability Testing, Accessibility, Information Architecture, Stakeholder Management, Agile, Mentoring

CERTIFICATIONS
Google UX Design Professional Certificate`;

const skillCatalog = ["JavaScript","TypeScript","React","Next.js","Node.js","Python","Java","C++","C#","SQL","AWS","Azure","Docker","Kubernetes","Git","REST APIs","GraphQL","Machine Learning","Data Analysis","Power BI","Tableau","Excel","Figma","Product Strategy","User Research","UX Design","UI Design","Prototyping","Design Systems","Wireframing","Usability Testing","Accessibility","Information Architecture","Stakeholder Management","Agile","Scrum","Project Management","Leadership","Mentoring","Communication","Marketing","SEO","Salesforce","HTML","CSS","MongoDB","PostgreSQL","TensorFlow","PyTorch"];
let currentProfile = null;

function icon(name){return `<i><svg viewBox="0 0 24 24">${icons[name] || icons.file}</svg></i>`}
$$("[data-icon]").forEach(el=>el.innerHTML=`<svg viewBox="0 0 24 24">${icons[el.dataset.icon]}</svg>`);
function escapeHtml(text=""){return text.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]))}
function lines(text){return text.replace(/\r/g,"").split("\n").map(x=>x.trim()).filter(Boolean)}
function section(text,headings){
  const all=lines(text), upper=headings.map(x=>x.toUpperCase());
  let start=all.findIndex(x=>upper.includes(x.toUpperCase()));
  if(start<0)return [];
  const known=["SUMMARY","PROFESSIONAL SUMMARY","PROFILE","EXPERIENCE","WORK EXPERIENCE","EMPLOYMENT","EDUCATION","ACADEMIC BACKGROUND","SKILLS","TECHNICAL SKILLS","CORE SKILLS","CERTIFICATIONS","PROJECTS","AWARDS","LANGUAGES"];
  let end=all.findIndex((x,i)=>i>start&&known.includes(x.toUpperCase()));
  return all.slice(start+1,end<0?all.length:end);
}
function unique(items){return [...new Set(items.filter(Boolean))]}
function extractExperience(text){
  const experienceLines=section(text,["EXPERIENCE","WORK EXPERIENCE","EMPLOYMENT"]);
  const entries=[]; let current=null;
  const datePattern=/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{1,2}\/\d{4}|\d{4}).{0,20}(Present|Current|Now|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{4})/i;
  experienceLines.forEach(line=>{
    const isBullet=/^[-•*]/.test(line), dateMatch=line.match(datePattern);
    if(!isBullet && (line.includes("|") || dateMatch) && (!current || current.description.length || line.includes("|"))){
      if(current)entries.push(current);
      const parts=line.split("|").map(x=>x.trim());
      current={role:parts[0]||"Position",company:parts[1]||"",period:parts.slice(2).join(" · "),description:[]};
      if(dateMatch && !current.period){current.period=dateMatch[0];current.role=line.replace(dateMatch[0],"").trim()}
    }else if(current && dateMatch && !current.period){current.period=line}
    else if(current){current.description.push(line.replace(/^[-•*]\s*/,""))}
  });
  if(current)entries.push(current);
  return entries.slice(0,8);
}
function extractEducation(text){
  const educationLines=section(text,["EDUCATION","ACADEMIC BACKGROUND"]);
  return educationLines.filter(x=>!/^-/.test(x)).slice(0,5).map(line=>{
    const parts=line.split("|").map(x=>x.trim());
    return {degree:parts[0],institution:parts[1]||"",year:parts[2]||((line.match(/\b(19|20)\d{2}\b/)||[])[0]||"")};
  });
}
function parseResume(text){
  const all=lines(text), email=(text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i)||[""])[0];
  const phone=(text.match(/(?:\+\d{1,3}[\s-]?)?(?:\(?\d{2,4}\)?[\s-]?)?\d{3,5}[\s-]\d{3,5}/)||[""])[0];
  const links=unique((text.match(/(?:https?:\/\/)?(?:www\.)?(?:linkedin\.com\/in\/[\w-]+|github\.com\/[\w-]+|[\w-]+\.(?:com|dev|design|io)\/?[\w/-]*)/gi)||[]));
  const name=(all[0]||"Unnamed candidate").replace(/[|•]/g,"").trim(), role=all[1]&&!all[1].includes("@")?all[1]:"Professional";
  const locationLine=all.slice(0,6).find(x=>x.includes("|")&&(x.includes(",")||/India|United States|USA|UK|Canada|Remote/i.test(x)))||"";
  const location=locationLine.split("|")[0].trim();
  const explicitSkills=section(text,["SKILLS","TECHNICAL SKILLS","CORE SKILLS"]).join(",").split(/[,|•]/).map(x=>x.trim()).filter(x=>x.length>1&&x.length<35);
  const detected=skillCatalog.filter(skill=>new RegExp(`\\b${skill.replace(/[.+]/g,"\\$&")}\\b`,"i").test(text));
  const skills=unique([...explicitSkills,...detected]).slice(0,30);
  const summaryLines=section(text,["SUMMARY","PROFESSIONAL SUMMARY","PROFILE"]);
  const experience=extractExperience(text), education=extractEducation(text);
  const yearMentions=[...text.matchAll(/\b(19|20)\d{2}\b/g)].map(x=>Number(x[0]));
  const earliest=yearMentions.length?Math.min(...yearMentions):new Date().getFullYear();
  const statedYears=(text.match(/(\d+)\+?\s+years?/i)||[])[1];
  const years=Number(statedYears||Math.min(25,Math.max(0,new Date().getFullYear()-earliest)));
  const summary=summaryLines.join(" ")||`${role} with ${years || "relevant"} years of professional experience. The resume highlights ${skills.slice(0,5).join(", ") || "a diverse professional background"}.`;
  const score=Math.min(98,42+(email?8:0)+(phone?7:0)+(summary?8:0)+Math.min(skills.length,10)+(experience.length*6)+(education.length*5)+(links.length?5:0));
  return {name,role,email,phone,links,location,skills,summary,experience,education,years,score,raw:text};
}
function render(profile){
  currentProfile=profile;
  $("#candidateName").textContent=profile.name; $("#candidateRole").textContent=profile.role;
  $("#candidateAvatar").textContent=profile.name.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
  $("#candidateMeta").innerHTML=[[profile.location,"location"],[profile.email,"mail"],[profile.phone,"phone"]].filter(x=>x[0]).map(x=>`<span>${icon(x[1])}${escapeHtml(x[0])}</span>`).join("");
  $("#scoreValue").textContent=profile.score; $("#scoreRing").style.setProperty("--score-angle",`${profile.score*3.6}deg`);
  $("#scoreLabel").textContent=profile.score>85?"Strong profile":profile.score>65?"Well structured":"Needs review";
  $("#yearsValue").textContent=`${profile.years}+ yrs`; $("#skillValue").textContent=profile.skills.length; $("#educationValue").textContent=profile.education.length;
  $("#summaryText").textContent=profile.summary; $("#experienceCount").textContent=profile.experience.length; $("#skillsCount").textContent=profile.skills.length; $("#educationCount").textContent=profile.education.length;
  const contact=[[profile.email,"mail","Email"],[profile.phone,"phone","Phone"],[profile.location,"location","Location"],[profile.links[0],"link","Portfolio / profile"]];
  $("#contactGrid").innerHTML=contact.filter(x=>x[0]).map(x=>`<div>${icon(x[1])}<span><small>${x[2]}</small><br>${escapeHtml(x[0])}</span></div>`).join("");
  $("#experienceList").innerHTML=profile.experience.length?profile.experience.map((item,i)=>`<article><div class="timeline-marker">${i+1}</div><div><header><h4>${escapeHtml(item.role)}</h4><small>${escapeHtml(item.period)}</small></header><small>${escapeHtml(item.company)}</small><p>${escapeHtml(item.description.join(" "))}</p></div></article>`).join(""):`<article><p>No structured experience entries were found. Review the source text and add details manually.</p></article>`;
  $("#skillCloud").innerHTML=profile.skills.map(x=>`<span>${escapeHtml(x)}</span>`).join("")||"<p class='muted'>No skills section detected.</p>";
  $("#signals").innerHTML=[`${profile.years}+ years experience`,`${profile.experience.length} career entries`,`${profile.skills.length} relevant skills`,profile.links.length?"Online profile included":"Contact-ready profile"].map(x=>`<span>${icon("check")}${escapeHtml(x)}</span>`).join("");
  $("#educationList").innerHTML=profile.education.length?profile.education.map(item=>`<article>${icon("book")}<div><h4>${escapeHtml(item.degree)}</h4><p>${escapeHtml(item.institution)}${item.year?` · ${escapeHtml(item.year)}`:""}</p></div></article>`).join(""):`<article><p class="muted">No education entries were detected.</p></article>`;
  $("#rawText").textContent=profile.raw;
  const highlights=[profile.years?`${profile.years}+ years of professional experience`:"Professional experience detected",profile.skills.length?`Strong capability mix with ${profile.skills.length} detected skills`:"Review skills manually",profile.experience[0]?.role?`Most recent position: ${profile.experience[0].role}`:"Resume is ready for recruiter review",profile.education[0]?.degree?`Academic background: ${profile.education[0].degree}`:"Contact details extracted successfully"];
  $("#highlightList").innerHTML=highlights.map(x=>`<span>${icon("check")}${escapeHtml(x)}</span>`).join("");
  const completeness=Math.min(100,45+(profile.email?10:0)+(profile.phone?8:0)+(profile.skills.length?12:0)+(profile.experience.length?15:0)+(profile.education.length?10:0));
  $("#completenessValue").textContent=`${completeness}%`; $("#completenessFill").style.width=`${completeness}%`;
  $("#completenessText").textContent=completeness>90?"The profile is complete and ready for recruiter review.":"Review missing details before adding this candidate.";
}
function showToast(message){$("#toast").textContent=message;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2200)}
function runAnalysis(){
  const text=$("#resumeText").value.trim(); if(text.length<40){showToast("Add more resume text before analyzing.");return}
  $("#uploadPanel").classList.add("hidden");$("#resultsPanel").classList.add("hidden");$("#processingPanel").classList.remove("hidden");
  const stages=[["Identifying contact information",22],["Mapping work experience",49],["Detecting skills and expertise",73],["Building candidate profile",100]];let i=0;
  const tick=()=>{const [label,progress]=stages[i];$("#processingLabel").textContent=label;$("#progressFill").style.width=`${progress}%`;$$(".processing-steps span").forEach((x,index)=>x.classList.toggle("active",index<=i));i++;if(i<stages.length)setTimeout(tick,310);else setTimeout(()=>{$("#processingPanel").classList.add("hidden");render(parseResume(text));$("#resultsPanel").classList.remove("hidden")},420)};tick();
}
async function readFile(file){
  if(file.size>5*1024*1024){showToast("Choose a file smaller than 5 MB.");return}
  const allowed=["txt","md","csv","html","rtf","pdf"], ext=file.name.split(".").pop().toLowerCase();
  if(!allowed.includes(ext)){showToast("Use TXT, MD, RTF, HTML, CSV or text-based PDF.");return}
  let text=await file.text();
  if(ext==="html")text=new DOMParser().parseFromString(text,"text/html").body.textContent;
  if(ext==="rtf")text=text.replace(/\\[a-z]+\d* ?/gi," ").replace(/[{}]/g," ");
  if(ext==="pdf")text=text.match(/\(([^()]*)\)/g)?.map(x=>x.slice(1,-1)).join(" ")||"";
  if(text.trim().length<40){showToast("Could not read enough text. Paste the resume content instead.");return}
  $("#resumeText").value=text;showToast(`${file.name} is ready to analyze.`);runAnalysis();
}
$("#loadSampleBtn").onclick=()=>{$("#resumeText").value=demoResume;showToast("Demo resume loaded.");$("#resumeText").scrollIntoView({behavior:"smooth",block:"center"})};
$("#analyzeBtn").onclick=runAnalysis;$("#clearPasteBtn").onclick=()=>{$("#resumeText").value=""};
$("#fileInput").onchange=e=>e.target.files[0]&&readFile(e.target.files[0]);
["dragenter","dragover"].forEach(type=>$("#dropZone").addEventListener(type,e=>{e.preventDefault();$("#dropZone").classList.add("dragging")}));
["dragleave","drop"].forEach(type=>$("#dropZone").addEventListener(type,e=>{e.preventDefault();$("#dropZone").classList.remove("dragging")}));
$("#dropZone").addEventListener("drop",e=>e.dataTransfer.files[0]&&readFile(e.dataTransfer.files[0]));
$("#backBtn").onclick=()=>{$("#resultsPanel").classList.add("hidden");$("#uploadPanel").classList.remove("hidden")};
$("#newAnalysisBtn").onclick=()=>{$("#resumeText").value="";$("#resultsPanel").classList.add("hidden");$("#processingPanel").classList.add("hidden");$("#uploadPanel").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})};
$$(".profile-tab").forEach(btn=>btn.onclick=()=>{$$(".profile-tab").forEach(x=>x.classList.remove("active"));btn.classList.add("active");$$(".profile-section").forEach(x=>x.classList.toggle("active",x.dataset.section===btn.dataset.target))});
$("#copyBtn").onclick=async()=>{await navigator.clipboard.writeText(JSON.stringify(currentProfile,null,2));showToast("Candidate JSON copied.")};
$("#exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(currentProfile,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`${currentProfile.name.toLowerCase().replace(/\W+/g,"-")}-profile.json`;a.click();URL.revokeObjectURL(a.href);showToast("Candidate profile exported.")};
$(".add-candidate-btn").onclick=()=>showToast("Candidate added to your local talent pool.");

const storageKeys={candidates:"resume-parser-candidates",roles:"resume-parser-roles",settings:"resume-parser-settings"};
const defaultRoles=[
  {id:"product-designer",title:"Senior Product Designer",department:"Design",location:"Bengaluru / Hybrid",description:"Lead product design for a growing B2B SaaS platform.",status:"Open"},
  {id:"frontend-engineer",title:"Frontend Engineer",department:"Engineering",location:"Remote",description:"Build accessible, responsive product experiences with React.",status:"Open"},
  {id:"growth-manager",title:"Growth Marketing Manager",department:"Marketing",location:"Mumbai / Hybrid",description:"Own acquisition experiments and lifecycle campaigns.",status:"Open"}
];
const defaultSettings={notifications:true,autoSave:true,compactMode:false};
function loadStore(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function saveStore(key,value){localStorage.setItem(key,JSON.stringify(value))}
function getCandidates(){return loadStore(storageKeys.candidates,[])}
function getRoles(){return loadStore(storageKeys.roles,defaultRoles)}
function getSettings(){return loadStore(storageKeys.settings,defaultSettings)}
function makeId(prefix){return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`}
function updateCandidateCount(){$("#candidateNavCount").textContent=getCandidates().length}
function applySettings(){document.body.classList.toggle("compact",getSettings().compactMode)}
function syncEditedProfile(){
  if(!currentProfile)return;
  currentProfile.name=$("#candidateName").textContent.trim()||currentProfile.name;
  currentProfile.role=$("#candidateRole").textContent.trim()||currentProfile.role;
  currentProfile.summary=$("#summaryText").textContent.trim()||currentProfile.summary;
}
function showWorkspace(){
  $("#managementView").classList.add("hidden");
  if(currentProfile)$("#resultsPanel").classList.remove("hidden");else $("#uploadPanel").classList.remove("hidden");
}
function selectAppView(view){
  $$(".nav-item[data-app-view]").forEach(btn=>btn.classList.toggle("active",btn.dataset.appView===view));
  $("#managementView").classList.toggle("hidden",view==="workspace");
  $("#uploadPanel").classList.add("hidden");$("#processingPanel").classList.add("hidden");$("#resultsPanel").classList.add("hidden");
  if(view==="workspace"){showWorkspace();return}
  renderManagementView(view);
}
function stat(iconName,value,label){return `<article class="dashboard-stat">${icon(iconName)}<strong>${value}</strong><span>${label}</span></article>`}
function emptyState(iconName,title,detail){return `<div class="empty-state">${icon(iconName)}<strong>${title}</strong><span>${detail}</span></div>`}
function renderCandidatesView(){
  const candidates=getCandidates();
  const rows=candidates.map(candidate=>`<tr><td><strong>${escapeHtml(candidate.name)}</strong><br><small>${escapeHtml(candidate.email||"No email")}</small></td><td>${escapeHtml(candidate.role)}</td><td>${candidate.years||0}+ years</td><td>${candidate.score}/100</td><td><div class="table-actions"><button class="small-btn" data-open-candidate="${candidate.id}">View</button><button class="danger-btn" data-remove-candidate="${candidate.id}">Remove</button></div></td></tr>`).join("");
  return `<div class="view-header"><div><p class="eyebrow accent">Talent pool</p><h2>Saved candidates</h2><p>Review profiles saved from resume analyses.</p></div><button class="primary-btn" data-start-analysis>${icon("plus")} Add candidate</button></div>
  <div class="dashboard-stats">${stat("users",candidates.length,"Saved candidates")}${stat("sparkles",candidates.reduce((sum,x)=>sum+x.skills.length,0),"Skills indexed")}${stat("briefcase",candidates.filter(x=>x.experience.length).length,"Experienced profiles")}${stat("chart",candidates.length?Math.round(candidates.reduce((sum,x)=>sum+x.score,0)/candidates.length):0,"Average score")}</div>
  <section class="management-card"><h3>Candidate directory</h3>${rows?`<div class="table-wrap"><table class="data-table"><thead><tr><th>Candidate</th><th>Current role</th><th>Experience</th><th>Score</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table></div>`:emptyState("users","No candidates saved yet","Analyze a resume and add the profile to build your talent pool.")}</section>`;
}
function renderRolesView(){
  const roles=getRoles();
  const cards=roles.map(role=>`<article class="role-card"><header><h4>${escapeHtml(role.title)}</h4><span class="status-open">${escapeHtml(role.status)}</span></header><p>${escapeHtml(role.description)}</p><footer><span>${escapeHtml(role.department)} · ${escapeHtml(role.location)}</span><button class="${role.status==="Open"?"danger-btn":"small-btn"}" data-toggle-role="${role.id}">${role.status==="Open"?"Close":"Reopen"}</button></footer></article>`).join("");
  return `<div class="view-header"><div><p class="eyebrow accent">Hiring plan</p><h2>Open roles</h2><p>Create roles and track the positions your team is hiring for.</p></div><button class="primary-btn" data-add-role>${icon("plus")} New role</button></div><div class="role-grid">${cards}</div>`;
}
function renderAnalyticsView(){
  const candidates=getCandidates(),roles=getRoles(),openRoles=roles.filter(x=>x.status==="Open").length;
  const skillCounts={};candidates.forEach(candidate=>candidate.skills.forEach(skill=>skillCounts[skill]=(skillCounts[skill]||0)+1));
  const skills=Object.entries(skillCounts).sort((a,b)=>b[1]-a[1]).slice(0,6),max=Math.max(1,...skills.map(x=>x[1]));
  const skillBars=skills.map(([skill,count])=>`<div class="bar-row"><span>${escapeHtml(skill)}</span><div class="bar-track"><span style="width:${count/max*100}%"></span></div><b>${count}</b></div>`).join("");
  const scoreGroups=[["Excellent",candidates.filter(x=>x.score>=85).length],["Good",candidates.filter(x=>x.score>=65&&x.score<85).length],["Needs review",candidates.filter(x=>x.score<65).length]],scoreMax=Math.max(1,...scoreGroups.map(x=>x[1]));
  const scoreBars=scoreGroups.map(([label,count])=>`<div class="bar-row"><span>${label}</span><div class="bar-track"><span style="width:${count/scoreMax*100}%"></span></div><b>${count}</b></div>`).join("");
  return `<div class="view-header"><div><p class="eyebrow accent">Recruiting insights</p><h2>Analytics</h2><p>Live metrics calculated from your locally saved talent pool.</p></div></div>
  <div class="dashboard-stats">${stat("users",candidates.length,"Candidates")}${stat("briefcase",openRoles,"Open roles")}${stat("chart",candidates.length?Math.round(candidates.reduce((sum,x)=>sum+x.score,0)/candidates.length):0,"Average score")}${stat("sparkles",Object.keys(skillCounts).length,"Unique skills")}</div>
  <div class="analytics-grid"><section class="management-card"><h3>Most common skills</h3>${skillBars||emptyState("chart","No skill data yet","Save candidate profiles to populate this report.")}</section><section class="management-card"><h3>Profile quality</h3>${candidates.length?scoreBars:emptyState("chart","No profile data yet","Saved candidates will be grouped by profile score.")}</section></div>`;
}
function renderSettingsView(){
  const settings=getSettings(),row=(key,title,detail)=>`<div class="setting-row"><div><strong>${title}</strong><span>${detail}</span></div><button class="switch ${settings[key]?"on":""}" data-setting="${key}" aria-label="${title}"></button></div>`;
  return `<div class="view-header"><div><p class="eyebrow accent">Preferences</p><h2>Settings</h2><p>Control local behavior for this browser.</p></div></div><section class="management-card"><h3>Workspace preferences</h3><div class="settings-list">${row("notifications","Recruiting notifications","Show activity updates for saved profiles and roles.")}${row("autoSave","Auto-save candidate profiles","Store profiles locally when you add them to your talent pool.")}${row("compactMode","Compact review mode","Use a tighter layout when reviewing profile data.")}</div></section><section class="management-card"><h3>Local data</h3><p class="muted">All candidate data remains in this browser. Clearing local data removes saved profiles and restores default roles.</p><button class="danger-btn" data-clear-data>Clear local data</button></section>`;
}
function renderManagementView(view){
  const renderers={candidates:renderCandidatesView,roles:renderRolesView,analytics:renderAnalyticsView,settings:renderSettingsView};
  $("#managementView").innerHTML=renderers[view]();
}
function openModal(html){$("#modalCard").innerHTML=html;$("#modalBackdrop").classList.remove("hidden")}
function closeModal(){$("#modalBackdrop").classList.add("hidden");$("#modalCard").innerHTML=""}
function openNewRoleModal(){openModal(`<h3>Create a new role</h3><p>Add a hiring target for your recruitment workspace.</p><form id="roleForm"><div class="form-grid"><label>Role title<input name="title" required placeholder="e.g. Product Manager"></label><label>Department<input name="department" required placeholder="e.g. Product"></label><label>Location<input name="location" required placeholder="e.g. Remote"></label><label>Description<textarea name="description" required placeholder="Describe the role briefly"></textarea></label></div><div class="modal-actions"><button type="button" class="secondary-btn" data-close-modal>Cancel</button><button class="primary-btn">Create role</button></div></form>`) }
function saveCandidate(){
  if(!currentProfile){showToast("Analyze a resume before saving a candidate.");return}
  syncEditedProfile();const candidates=getCandidates(),existing=candidates.find(x=>x.email&&x.email===currentProfile.email);
  const saved={...currentProfile,id:existing?.id||makeId("candidate"),savedAt:new Date().toISOString()};
  if(existing)candidates.splice(candidates.indexOf(existing),1,saved);else candidates.unshift(saved);
  saveStore(storageKeys.candidates,candidates);updateCandidateCount();showToast(existing?"Candidate profile updated.":"Candidate added to your talent pool.");
}
function startNewAnalysis(){currentProfile=null;selectAppView("workspace");$("#resumeText").value="";$("#resultsPanel").classList.add("hidden");$("#uploadPanel").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})}

$$(".nav-item[data-app-view]").forEach(btn=>btn.onclick=()=>selectAppView(btn.dataset.appView));
$("#newAnalysisBtn").onclick=startNewAnalysis;
$(".add-candidate-btn").onclick=saveCandidate;
$("#editSummaryBtn").onclick=()=>{$("#summaryText").focus();showToast("Summary is ready to edit.")};
$("#candidateName").addEventListener("blur",syncEditedProfile);$("#candidateRole").addEventListener("blur",syncEditedProfile);$("#summaryText").addEventListener("blur",syncEditedProfile);
$("#copyBtn").onclick=async()=>{syncEditedProfile();try{await navigator.clipboard.writeText(JSON.stringify(currentProfile,null,2));showToast("Candidate JSON copied.")}catch{showToast("Clipboard access is unavailable in this browser.")}};
$("#exportBtn").onclick=()=>{syncEditedProfile();const blob=new Blob([JSON.stringify(currentProfile,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`${currentProfile.name.toLowerCase().replace(/\W+/g,"-")}-profile.json`;a.click();URL.revokeObjectURL(a.href);showToast("Candidate profile exported.")};
$("#notificationBtn").onclick=e=>{e.stopPropagation();const enabled=getSettings().notifications;$("#notificationPopover").innerHTML=`<h4>Notifications</h4><button class="popover-item"><strong>${enabled?"Activity updates enabled":"Notifications paused"}</strong><small>Manage this preference in Settings.</small></button><button class="popover-item"><strong>${getCandidates().length} saved candidates</strong><small>Your talent pool is stored locally.</small></button><button class="popover-item"><strong>${getRoles().filter(x=>x.status==="Open").length} open roles</strong><small>Review your active hiring plan.</small></button>`;$("#notificationPopover").classList.toggle("hidden");$("#profilePopover").classList.add("hidden")};
$("#profileMenuBtn").onclick=e=>{e.stopPropagation();$("#profilePopover").innerHTML=`<button class="popover-item" data-profile-settings><strong>Alex Kim</strong><small>HR Manager · Local workspace</small></button><button class="popover-item" data-export-talent><strong>Export talent pool</strong><small>Download all saved candidates as JSON.</small></button>`;$("#profilePopover").classList.toggle("hidden");$("#notificationPopover").classList.add("hidden")};
document.addEventListener("click",e=>{
  if(!e.target.closest(".popover")&&!e.target.closest("#notificationBtn")&&!e.target.closest("#profileMenuBtn")){$$(".popover").forEach(x=>x.classList.add("hidden"))}
  const start=e.target.closest("[data-start-analysis]");if(start)startNewAnalysis();
  const addRole=e.target.closest("[data-add-role]");if(addRole)openNewRoleModal();
  const close=e.target.closest("[data-close-modal]");if(close)closeModal();
  const open=e.target.closest("[data-open-candidate]");if(open){const candidate=getCandidates().find(x=>x.id===open.dataset.openCandidate);if(candidate){render(candidate);selectAppView("workspace")}}
  const remove=e.target.closest("[data-remove-candidate]");if(remove){saveStore(storageKeys.candidates,getCandidates().filter(x=>x.id!==remove.dataset.removeCandidate));updateCandidateCount();renderManagementView("candidates");showToast("Candidate removed.")}
  const toggle=e.target.closest("[data-toggle-role]");if(toggle){const roles=getRoles(),role=roles.find(x=>x.id===toggle.dataset.toggleRole);role.status=role.status==="Open"?"Closed":"Open";saveStore(storageKeys.roles,roles);renderManagementView("roles");showToast(`Role marked ${role.status.toLowerCase()}.`)}
  const setting=e.target.closest("[data-setting]");if(setting){const settings=getSettings();settings[setting.dataset.setting]=!settings[setting.dataset.setting];saveStore(storageKeys.settings,settings);applySettings();renderManagementView("settings");showToast("Preference updated.")}
  if(e.target.closest("[data-clear-data]")){saveStore(storageKeys.candidates,[]);saveStore(storageKeys.roles,defaultRoles);saveStore(storageKeys.settings,defaultSettings);updateCandidateCount();applySettings();renderManagementView("settings");showToast("Local workspace data cleared.")}
  if(e.target.closest("[data-profile-settings]"))selectAppView("settings");
  if(e.target.closest("[data-export-talent]")){const blob=new Blob([JSON.stringify(getCandidates(),null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="resume-parser-talent-pool.json";a.click();URL.revokeObjectURL(a.href);showToast("Talent pool exported.")}
});
$("#modalBackdrop").onclick=e=>{if(e.target===$("#modalBackdrop"))closeModal()};
document.addEventListener("submit",e=>{if(e.target.id!=="roleForm")return;e.preventDefault();const data=new FormData(e.target),roles=getRoles();roles.unshift({id:makeId("role"),title:data.get("title"),department:data.get("department"),location:data.get("location"),description:data.get("description"),status:"Open"});saveStore(storageKeys.roles,roles);closeModal();renderManagementView("roles");showToast("New role created.")});
updateCandidateCount();
applySettings();
