/* ============ EDIT HERE ============ */
const CONFIG = {
  whatsapp: "201043372184",           // digits only, with country code
  whatsappDisplay: "+20 104 337 2184",// shown as text
  mainSite: "https://digitalroom-eg.github.io/", // Digital Room company site
};

/* Add a new project = add an object here, then drop its images in projects/<id>/ */
const PROJECTS = [
  {
    id: "kayan",
    name: { en: "Kayan", ar: "كيان" },
    category: { en: "Healthcare Website", ar: "موقع طبي" },
    line: { en: "Integrated Medical Hub — a bilingual-ready website for specialty clinics.", ar: "كيان للرعاية الطبية المتكاملة — موقع لعيادات تخصصية." },
    intro: { en: "A website for Kayan Integrated Medical Hub, presenting its specialties, branches and contact details in a clean, easy-to-navigate experience.",
             ar: "موقع كيان للرعاية الطبية المتكاملة، يعرض التخصصات والفروع وبيانات التواصل بتجربة واضحة وسهلة التصفح." },
    url: "https://kayan-medical-hub.vercel.app/home",
   cover: "imgs/kayan/kayandes.jfif.jpg",
desktop: "imgs/kayan/kayandes.jfif.jpg",

mobile: [
  "imgs/kayan/45m.jfif.jpg",
  "imgs/kayan/aaa.jfif.jpg",
  "imgs/kayan/ccc.jfif.jpg",
  "imgs/kayan/vv.jfif.jpg"
],

shots: [
  "imgs/kayan/eee.jfif.jpg",
  "imgs/kayan/123m.jfif.jpg"
]
  },
  {
    id: "mazag",
    name: { en: "Mazag Café", ar: "كافيه مزاج" },
    category: { en: "Café Menu Website", ar: "موقع منيو كافيه" },
    line: { en: "A bilingual digital menu with table reservations for a specialty café.", ar: "منيو رقمي بالعربي والإنجليزي مع حجز طاولات لكافيه متخصص." },
    intro: { en: "A digital menu for Mazag Café with Arabic and English, browsable by category, with a built-in order list and online table booking.",
             ar: "منيو رقمي لكافيه مزاج بالعربي والإنجليزي، بتصفح حسب الأقسام وقائمة طلب جاهزة وحجز طاولات أونلاين." },
    url: "https://mazagcafe.github.io/",
    cover: "imgs/mazag/cover.jpg",
    desktop: "imgs/mazag/desktop.jpg",
    mobile: [
      "imgs/mazag/m1.jpg",
      "imgs/mazag/m2.jpg",
      "imgs/mazag/m3.jpg",
      "imgs/mazag/m4.jpg"
    ],
    shots: [
      "imgs/mazag/s1.jpg",
      "imgs/mazag/s2.jpg"
    ]
  }
];
/* =================================== */

const I18N = {
  en:{nav_projects:"Projects",nav_contact:"Contact",eyebrow:"Digital Room — Projects",
    h1:["WE BUILD","DIGITAL","EXPERIENCES."],sub:"A selection of digital projects crafted by Digital Room.",
    cta:"Explore Projects",scroll:"Scroll",sel:"Selected Projects",view:"View Project",back:"All projects",
    visit:"Visit Live Website",q:"Have a project in mind?",wa:"Chat on WhatsApp",site:"Visit Digital Room",
    foot:"Crafted by Digital Room",count:n=>n+(n===1?" project":" projects"),
    ph:"Screenshot slot",d:"Desktop",m:"Mobile"},
  ar:{nav_projects:"المشاريع",nav_contact:"تواصل",eyebrow:"ديجيتال روم — المشاريع",
    h1:["نصنع","تجارب رقمية","تترك أثرًا."],sub:"مجموعة مختارة من المشاريع الرقمية التي صنعتها ديجيتال روم.",
    cta:"استكشف المشاريع",scroll:"مرر",sel:"مشاريع مختارة",view:"عرض المشروع",back:"كل المشاريع",
    visit:"زيارة الموقع المباشر",q:"عندك مشروع في بالك؟",wa:"تواصل عبر واتساب",site:"زيارة موقع ديجيتال روم",
    foot:"من تصميم وتطوير ديجيتال روم",count:n=>n+" مشروع",
    ph:"مكان الصورة",d:"ديسكتوب",m:"موبايل"}
};
let lang="en"; try{lang=localStorage.getItem("dr-lang")||"en"}catch(e){}
const $=s=>document.querySelector(s), t=k=>I18N[lang][k];
const arrow='<svg width="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14m0 0l-6-6m6 6l-6 6"/></svg>';

function img(src,cls,label){
  const i=new Image(); i.src=src; i.alt=label||""; i.loading="lazy"; if(cls) i.className=cls;
  i.onerror=()=>{const d=document.createElement("div");d.className="ph";
    d.innerHTML=`<b>${t("ph")}</b><code>${src}</code>`; i.replaceWith(d)};
  return i;
}
function h1(){
  const el=$("#h1"); el.innerHTML="";
  let n=0;
  t("h1").forEach((line,li)=>{
    line.split(" ").forEach(word=>{
      const w=document.createElement("span");w.className="w";
      const s=document.createElement("span");s.textContent=word+"\u00A0";s.style.animationDelay=(.15+n*.12)+"s";n++;
      if(li===1) w.classList.add("accent");
      w.appendChild(s);el.appendChild(w);
    });
    if(li<2) el.appendChild(document.createElement("br"));
  });
}
function grid(){
  const g=$("#grid"); g.innerHTML="";
  const pat=["s7","s5","s5","s7"];
  PROJECTS.forEach((p,i)=>{
    const a=document.createElement("a");
    a.href="#project-"+p.id;
    a.className="card rv "+(PROJECTS.length===1?"full":pat[i%4]);
    a.innerHTML=`<div class="thumb"><span class="num">${String(i+1).padStart(2,"0")}</span><div class="media"></div>
      <span class="view">${t("view")} ${arrow}</span></div>
      <div class="meta"><div><h3>${p.name[lang]}</h3><p>${p.line[lang]}</p></div><span class="cat">${p.category[lang]}</span></div>`;
    a.querySelector(".media").appendChild(img(p.cover,"cover",p.name[lang]));
    g.appendChild(a);
  });
  $("#count").textContent=t("count")(PROJECTS.length);
  observe();
}
function detail(id){
  const p=PROJECTS.find(x=>x.id===id); if(!p) return home();
  $("#home").style.display="none"; $("#detail").style.display="block";
  const d=$("#detailInner");
  d.innerHTML=`<a class="back" href="#">${'<svg width="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M19 12H5m0 0l6-6m-6 6l6 6"/></svg>'} ${t("back")}</a>
    <h1 class="d-title rv">${p.name[lang]}</h1>
    <div class="d-row rv"><p>${p.intro[lang]}</p>
      <div class="d-side"><span class="cat">${p.category[lang]}</span>
      <a class="visit" href="${p.url}" target="_blank" rel="noopener">${t("visit")} ${arrow}</a></div></div>
    <div class="stage rv" id="stage"></div>
    <div class="shots rv" id="shots"></div>
    <div class="mobiles rv" id="mobiles"></div>`;
  const st=$("#stage");
  const desk=document.createElement("div");desk.className="desk";
  desk.innerHTML=`<div class="top"><i></i><i></i><i></i><span>${p.url.replace(/^https?:\/\//,"")}</span></div><div class="screen"></div>`;
  desk.querySelector(".screen").appendChild(img(p.desktop,"",p.name[lang]+" desktop"));
  st.appendChild(desk);
  const ph=document.createElement("div");ph.className="phone";ph.innerHTML='<div class="screen"></div>';
  ph.querySelector(".screen").appendChild(img(p.mobile[0],"",p.name[lang]+" mobile"));
  st.appendChild(ph);
  p.shots.forEach((s,i)=>{const w=document.createElement("div");w.className="shot"+(i===0?" wide":"");w.appendChild(img(s,"",p.name[lang]));$("#shots").appendChild(w)});
  p.mobile.slice(1).forEach(s=>{const w=document.createElement("div");w.className="phone";w.innerHTML='<div class="screen"></div>';w.querySelector(".screen").appendChild(img(s,"",p.name[lang]+" mobile"));$("#mobiles").appendChild(w)});
  window.scrollTo(0,0); observe();
}
function home(scrollTo){
  $("#detail").style.display="none"; $("#home").style.display="block";
  if(scrollTo){const el=document.getElementById(scrollTo);el&&el.scrollIntoView({behavior:"smooth"})} else window.scrollTo(0,0);
}
function route(){
  const h=location.hash.replace("#","");
  if(h.startsWith("project-")) detail(h.slice(8)); else home();
}
function apply(){
  document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("#langBtn").textContent=lang==="ar"?"English":"العربية";
  document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
  document.title=lang==="ar"?"ديجيتال روم — المشاريع":"Digital Room — Projects";
  $("#wa").href="https://wa.me/"+CONFIG.whatsapp; $("#site").href=CONFIG.mainSite;
  $("#phoneTxt").textContent=CONFIG.whatsappDisplay;
  h1(); grid();
  if(location.hash.startsWith("#project-")) detail(location.hash.slice(9));
}
$("#langBtn").onclick=()=>{lang=lang==="ar"?"en":"ar";try{localStorage.setItem("dr-lang",lang)}catch(e){};apply()};
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-go]");
  if(g){e.preventDefault();const go=()=>document.getElementById(g.dataset.go).scrollIntoView({behavior:"smooth"});
    if($("#home").style.display==="none"){history.pushState(null,"",location.pathname);route();setTimeout(go,50)}else go()}
  if(e.target.closest("[data-home]")){e.preventDefault();history.pushState(null,"",location.pathname+location.search);route()}
});
window.addEventListener("hashchange",route);
let io;function observe(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});document.querySelectorAll(".rv:not(.in)").forEach(e=>io.observe(e))}
addEventListener("scroll",()=>$("#hdr").classList.toggle("solid",scrollY>30),{passive:true});
$("#yr").textContent=new Date().getFullYear();
apply(); route();

/* Intro: big logo -> flies into the header -> hero headline starts */
(function(){
  const intro=$("#intro"), L=$("#introLogo"), hl=document.querySelector(".brand img");
  const done=()=>{document.body.classList.remove("intro");document.body.classList.add("ready");intro.remove();hl.style.opacity=1;window.dispatchEvent(new Event("scroll"))};
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce||location.hash.startsWith("#project-")){done();return}
  document.body.classList.add("intro"); hl.style.opacity=0;
  const start=()=>setTimeout(()=>{
    const a=L.getBoundingClientRect(), b=hl.getBoundingClientRect();
    const dx=(b.left+b.width/2)-(a.left+a.width/2), dy=(b.top+b.height/2)-(a.top+a.height/2), sc=b.width/a.width;
    document.body.classList.add("hdr-in"); intro.classList.add("go");
    L.style.transform=`translate(-50%,-50%) translate(${dx}px,${dy}px) scale(${sc})`;
    setTimeout(()=>{hl.style.opacity=1;L.style.opacity=0;setTimeout(done,150)},1280);
  },2100);
  L.complete?start():(L.onload=start,L.onerror=done);
})();