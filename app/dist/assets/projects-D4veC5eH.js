import"./style-BNUEQ8xG.js";import{i,b as x,r as z,g as J,s as Q,c as Z,m as ee,p as te,d as se,e as ne,f as oe,h as P,j as D,k as ae,l as re,u as ce,n as ie,o as N,q as le,t as de,v as fe,a as ue}from"./animation-Dbvq6cuq.js";/**
 * Anime.js - timeline - ESM
 * @version v4.2.2
 * @license MIT
 * @copyright 2025 - Julian Garnier
 */const pe=(s,e)=>{if(Q(e,"<")){const t=e[1]==="<",n=s._tail,o=n?n._offset+n._delay:0;return t?o:o+n.duration}},ge=(s,e)=>{let t=s.iterationDuration;if(t===ee&&(t=0),i(e))return t;if(x(+e))return+e;const n=e,o=s?s.labels:null,l=!Z(o),c=pe(s,n),d=!i(c),E=z.exec(n);if(E){const f=E[0],r=n.split(f),u=l&&r[0]?o[r[0]]:t,h=d?c:l?u:t,k=+r[1];return J(h,k,f[0])}else return d?c:l?i(o[n])?t:o[n]:t};/**
 * Anime.js - utils - ESM
 * @version v4.2.2
 * @license MIT
 * @copyright 2025 - Julian Garnier
 */const me=(s=0,e=1,t=0)=>{const n=10**t;return Math.floor((Math.random()*(e-s+1/n)+s)*n)/n},he=s=>{let e=s.length,t,n;for(;e;)n=me(0,--e),t=s[e],s[e]=s[n],s[n]=t;return s};/**
 * Anime.js - utils - ESM
 * @version v4.2.2
 * @license MIT
 * @copyright 2025 - Julian Garnier
 */const ye=(s,e={})=>{let t=[],n=0;const o=e.from,l=e.reversed,c=e.ease,d=!i(c),f=d&&!i(c.ease)?c.ease:d?te(c):null,r=e.grid,u=e.axis,h=e.total,k=i(o)||o===0||o==="first",C=o==="center",j=o==="last",F=o==="random",p=ie(s),y=e.use,S=p?N(s[0]):N(s),V=p?N(s[1]):0,A=ce.exec((p?s[1]:s)+de),$=e.start||0+(p?S:0);let g=k?0:x(o)?o:0;return(Y,B,X,T)=>{const[M]=se(Y),v=i(h)?X:h,b=i(y)?!1:ne(y)?y(M,B,v):oe(M,y),H=x(b)||le(b)&&x(+b)?+b:B;if(C&&(g=(v-1)/2),j&&(g=v-1),!t.length){for(let a=0;a<v;a++){if(!r)t.push(P(g-a));else{const _=C?(r[0]-1)/2:g%r[0],G=C?(r[1]-1)/2:D(g/r[0]),K=a%r[0],U=D(a/r[0]),w=_-K,L=G-U;let I=ae(w*w+L*L);u==="x"&&(I=-w),u==="y"&&(I=-L),t.push(I)}n=fe(...t)}f&&(t=t.map(a=>f(a/n)*n)),l&&(t=t.map(a=>u?a<0?a*-1:-a:P(n-a))),F&&(t=he(t))}const W=p?(V-S)/n:S;let m=(T?ge(T,i(e.start)?T.iterationDuration:$):$)+(W*re(t[H],2)||0);return e.modifier&&(m=e.modifier(m)),A&&(m=`${m}${A[2]}`),m}},q=document.getElementById("themeToggle");q&&q.addEventListener("click",()=>{const s=document.documentElement.classList.toggle("dark");try{localStorage.setItem("theme",s?"dark":"light")}catch{}});const O={fullstack:[{title:"DevConnect",description:"A MERN-based developer social network.",tech:["React","MongoDB","Express","Node.js"],live:"#",repo:"#"},{title:"Ecommerce Admin",description:"Custom dashboard with charts and order management.",tech:["React","Tailwind","Firebase"],live:"#",repo:"#"}],aiml:[{title:"Image Classifier",description:"CNN-based image classification with PyTorch.",tech:["Python","PyTorch","Flask"],live:"#",repo:"#"},{title:"ChatGPT App",description:"Built with OpenAI API and LangChain.",tech:["Python","LangChain","Streamlit"],live:"#",repo:"#"}],cyber:[{title:"CTF Writeups",description:"Writeups of challenges solved in HTB/TryHackMe.",tech:["Markdown","Kali Linux"],live:"#",repo:"#"},{title:"Network Scanner",description:"Custom Nmap wrapper with reporting.",tech:["Python","Socket","Scapy"],live:"#",repo:"#"}]};function R(s){const e=document.createElement("article");return e.className="card p-6 relative overflow-hidden",e.innerHTML=`
    <div class="pointer-events-none absolute inset-0 opacity-0 glare"></div>
    <h3 class="font-semibold">${s.title}</h3>
    <p class="mt-2 opacity-80">${s.description}</p>
    <div class="mt-3 flex flex-wrap gap-2 text-xs opacity-70">${s.tech.map(t=>`<span class='border rounded px-2 py-1 border-black/15 dark:border-white/15'>${t}</span>`).join("")}</div>
    <div class="mt-4 flex gap-3">
      <a class="btn-secondary" href="${s.live}">Live</a>
      <a class="btn-secondary" href="${s.repo}">Repo</a>
    </div>
  `,e.addEventListener("mousemove",t=>{const n=e.getBoundingClientRect(),o=e.querySelector(".glare"),l=t.clientX-n.left,c=t.clientY-n.top;o.style.opacity=.4,o.style.background=`radial-gradient(300px circle at ${l}px ${c}px, rgba(255,255,255,0.6), transparent 40%)`}),e.addEventListener("mouseleave",()=>{const t=e.querySelector(".glare");t.style.opacity=0}),e}function ve(){const s=document.getElementById("fullstack-grid"),e=document.getElementById("aiml-grid"),t=document.getElementById("cyber-grid");O.fullstack.forEach(o=>s.appendChild(R(o))),O.aiml.forEach(o=>e.appendChild(R(o))),O.cyber.forEach(o=>t.appendChild(R(o)));const n=document.querySelectorAll("#project-categories .card");ue(n,{opacity:[0,1],translateY:[12,0],delay:ye(.08),duration:.5,ease:"out-quad"})}ve();
