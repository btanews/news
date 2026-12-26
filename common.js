"use strict";
const menuButton = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (menuButton && mobileMenu) {
  function closeMenu(){ mobileMenu.classList.add("hidden"); menuButton.setAttribute("aria-expanded","false"); }
  menuButton.addEventListener("click",()=>{const hidden=mobileMenu.classList.toggle("hidden");menuButton.setAttribute("aria-expanded",String(!hidden));});
  mobileMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
}
const form=document.getElementById("memberForm");
if(form)form.addEventListener("submit",e=>{e.preventDefault();const feedback=document.getElementById("formFeedback");const name=document.getElementById("teacherName").value.trim();feedback.textContent=name+" గారు, ఇది నమూనా ఫారం మాత్రమే. మీ దరఖాస్తు ఇంకా పంపబడలేదు.";feedback.classList.remove("hidden");});
