// ===== غيّر بياناتك من هنا =====
const D={
name:"Abdelrahman Basem Bassiouny", title:"MEAN Stack Developer", email:"abdobasem200520@gmail.com", phone:"+20 112 542 2969",
photo:"images/me.jpg", cv:"cv/Abdelrahman-Basem-CV.pdf",   // مسار الصورة ومسار الـ CV
social:[["in","https://www.linkedin.com/in/abdo-basem-048000427/"],["GH","https://github.com/abdobasem200520-bit"]],
stats:[["Junior","Developer"],["3+","Projects"],["9","Technologies"]],
servicesSub:"What I can build for you",
services:[["Front-End Development","Clean web pages built with HTML5, CSS and JavaScript ES6."],
["Responsive Design","Layouts that fit every screen using Tailwind CSS and Bootstrap."],
["Angular Apps","Structured single-page applications built with Angular."],
["React Apps","Interactive user interfaces built from reusable React components."],
["Back-End Development","Server-side logic and APIs with Node.js."],
["Databases","Designing and querying data with SQL Server."]],
aboutSub:"Junior MEAN Stack Developer",
about:"I am a junior MEAN stack developer who enjoys turning ideas into working web applications. I build responsive front ends with HTML5, CSS, Tailwind, Bootstrap, JavaScript ES6, Angular and React, and work on the back end with Node.js and SQL Server. I am always learning and looking for new challenges.",
skills:[["HTML5",90,"H5"],["CSS",85,"CSS"],["JavaScript ES6",80,"JS"],["React",72,"Re"],["Angular",70,"Ng"],["TypeScript",66,"TS"],["Tailwind CSS",64,"TW"],["Node.js",60,"Nd"],["MongoDB",55,"DB"],["SQL Server",50,"SQL"]],
categories:["Websites","Web apps","Desktop apps"],
projects:[{name:"Hypermarket Management System",cat:2,img:"images/hypermarket.png",fit:true,tech:"SQL Server"},{name:"Bookshop",cat:1,img:"images/bookshop.png",fit:true,tech:"Angular, TypeScript, Node.js",live:"https://abdobasem200520-bit.github.io/bookshop-frontend/",code:"https://github.com/abdobasem200520-bit/bookshop-frontend"},{name:"Basuniny Car",cat:1,img:"images/basuniny-car.png",fit:true,tech:"React, Tailwind CSS, Strapi",code:"https://github.com/abdobasem200520-bit/car_store"}]
};
// =================================
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
all('[data-t]').forEach(e=>e.textContent=D[e.dataset.t]);
const links=[["home","Home"],["services","Services"],["about","About me"],["portfolio","Portfolio"],["contact","Contact me"]].map(([h,t])=>`<a href="#${h}">${t}</a>`).join('');
$('#nav').innerHTML=$('#fnav').innerHTML=links;
$('#menu').onclick=()=>$('#nav').classList.toggle('open');
$('#nav').onclick=()=>$('#nav').classList.remove('open');
all('.social').forEach(e=>e.innerHTML=D.social.map(([t,u])=>`<a ${u?`href="${u}" target="_blank" rel="noopener"`:''}>${t}</a>`).join(''));
$('#stats').innerHTML=D.stats.map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join('');
all('.ph').forEach(e=>e.innerHTML=D.photo?`<img src="${D.photo}" alt="${D.name}">`:'<svg viewBox="0 0 100 150" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Photo placeholder" fill="#555"><circle cx="50" cy="50" r="20"/><path d="M10 150v-35c0-50 80-50 80 0v35z"/></svg>');
all('.cv').forEach(a=>{if(D.cv){a.href=D.cv;a.target="_blank"}else a.hidden=true});
$('#srv').innerHTML=D.services.map(s=>`<div class="card"><svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 014-4h6a4 4 0 014 4v2M16 3a4 4 0 010 8M22 21v-2a4 4 0 00-3-4"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
D.services.forEach(s=>$('#sel').add(new Option(s[0])));
$('#skills').innerHTML=D.skills.map(([n,p,i])=>`<div class="skill"><div class="ring" data-p="${p}" style="--p:${p}"><span>${i}</span></div><b>${p}%</b>${n}</div>`).join('');
$('#projects').innerHTML=D.projects.map(p=>`<article class="proj" data-c="${p.cat}"><div class="thumb" ${p.img?`style="background-image:url('${p.img}')${p.fit?';background-size:contain;background-repeat:no-repeat':''}"`:''}>${p.img?'':'Project image'}</div><div><span>${p.name}</span><span>${D.categories[p.cat]}</span></div>${p.tech?`<p style="padding:0 16px 8px">${p.tech}</p>`:''}${(p.live||p.code)?`<div class="plinks">${p.live?`<a href="${p.live}" target="_blank" rel="noopener">Live demo</a>`:''}${p.code?`<a href="${p.code}" target="_blank" rel="noopener">Code</a>`:''}</div>`:''}</article>`).join('');
$('#filters').innerHTML=["All",...D.categories].map((c,i)=>`<button class="${i?'':'on'}" data-i="${i-1}">${c}</button>`).join('');
$('#filters').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;
all('#filters button').forEach(b=>b.classList.toggle('on',b===e.target));
all('.proj').forEach(p=>p.hidden=i!="-1"&&p.dataset.c!==i)};
$('#form').onsubmit=e=>{e.preventDefault();
const body=[...new FormData(e.target)].map(([k,v])=>k+': '+v).join('\n');
$('#msg').textContent="Your email app should open. If it doesn’t, write to "+D.email;
location.href=`mailto:${D.email}?subject=Project inquiry&body=${encodeURIComponent(body)}`};
$('#by').textContent=`Designed by ${D.name}, ${D.title}`;
// ===== أنيميشن المهارات + Empty State =====
(()=>{
// الدواير تتملي تدريجياً لما قسم المهارات يظهر
const box=document.querySelector('#skills');
const items=[...box.querySelectorAll('.skill')].map((s,i)=>({ring:s.querySelector('.ring'),num:s.querySelector('b'),p:D.skills[i][1]}));
const draw=t=>items.forEach(x=>{const v=Math.round(x.p*t);x.ring.style.setProperty('--p',v);x.num.textContent=v+'%'});
// القيم الحقيقية ظاهرة من الأول، والأنيميشن بيبدأ بس لما القسم يبان
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(([e])=>{
    if(!e.isIntersecting)return;
    io.disconnect();
    let start;
    const step=now=>{start??=now;const t=Math.min((now-start)/1200,1);draw(1-(1-t)**3);if(t<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  },{threshold:.2});
  io.observe(box);
}

// رسالة لما التصنيف مفيهوش مشاريع
const grid=document.querySelector('#projects');
const empty=document.createElement('div');
empty.style.cssText='text-align:center;padding:60px 24px;border:2px dashed #333;border-radius:16px';
empty.innerHTML='<div style="font-size:48px">📂</div><h3 style="color:#dfdfdf;margin:10px 0">No projects yet</h3><p>New projects in this category are coming soon.</p>';
grid.after(empty);
const check=()=>empty.hidden=[...grid.children].some(p=>!p.hidden);
check();
document.querySelector('#filters').addEventListener('click',check);
})();
