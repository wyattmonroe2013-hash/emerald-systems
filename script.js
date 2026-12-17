const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
// Subtle reveal-on-scroll for content blocks.
const revealTargets=document.querySelectorAll(".project-card,.principle-list article,.intro-main,.work-heading,.statement-inner,.parent-inner,.contact-main");
if("IntersectionObserver" in window){
  revealTargets.forEach(el=>el.classList.add("reveal"));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
  }),{threshold:.12});
  revealTargets.forEach(el=>observer.observe(el));
}