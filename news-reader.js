"use strict";
(() => {
  const items=Array.isArray(window.BTA_NEWS)?window.BTA_NEWS.filter(item=>item&&typeof item.title==="string"&&item.title.trim()):[];
  const $=id=>document.getElementById(id);
  const controls=[$("firstNews"),$("prevNews"),$("nextNews"),$("lastNews")];
  let current=0;
  const requested=()=>{const match=location.hash.match(/^#page=(\d+)$/);return match?Number(match[1])-1:0;};
  const clamp=i=>Math.max(0,Math.min(items.length-1,Number.isFinite(i)?i:0));
  function allowedUrl(value,image=false){
    if(typeof value!=="string"||!value.trim())return "";
    try { const url=new URL(value,document.baseURI);
      if(url.protocol==="https:"||url.protocol==="http:")return url.href;
      if(image && url.protocol==="file:" && location.protocol==="file:")return url.href;
    } catch{}
    return "";
  }
  function render(i,focus=false,save=false){
    if(!items.length){
      $("articleBody").hidden=true;$("newsEmpty").hidden=false;
      $("readerCount").textContent="0 వార్తలు";$("readerPosition").textContent="పేజీ 0 / 0";
      controls.forEach(b=>b.disabled=true);return;
    }
    current=clamp(i);const item=items[current];
    $("newsTitle").textContent=item.title;
    $("newsDate").textContent=item.date||"";
    $("newsCategory").textContent=item.category||"";
    $("newsCategory").hidden=!item.category;
    $("newsSample").hidden=!item.sample;
    $("newsBody").textContent=item.body||"";
    const img=$("newsImage"); const src=allowedUrl(item.image,true);
    img.hidden=!src;img.alt=item.title;
    if(src){img.src=src;}else img.removeAttribute("src");
    const link=$("newsSource"),href=allowedUrl(item.source);
    link.hidden=!href;if(href)link.href=href;else link.removeAttribute("href");
    $("readerCount").textContent="వార్త "+(current+1)+" / "+items.length;
    $("readerPosition").textContent="పేజీ "+(current+1)+" / "+items.length;
    controls[0].disabled=controls[1].disabled=current===0;
    controls[2].disabled=controls[3].disabled=current===items.length-1;
    const pct=Math.round((current+1)/items.length*100);
    $("readerProgress").setAttribute("aria-valuenow",String(pct));
    $("readerProgress").firstElementChild.style.width=pct+"%";
    if(save && location.hash!=="#page="+(current+1))location.hash="page="+(current+1);
    if(focus){ $("newsTitle").focus({preventScroll:true}); $("newsCard").scrollIntoView({block:"start",behavior:"auto"});}
  }
  $("newsImage").addEventListener("error",()=>{$("newsImage").hidden=true;});
  const go=i=>render(i,true,true);
  controls[0].addEventListener("click",()=>go(0));
  controls[1].addEventListener("click",()=>go(current-1));
  controls[2].addEventListener("click",()=>go(current+1));
  controls[3].addEventListener("click",()=>go(items.length-1));
  window.addEventListener("hashchange",()=>render(requested()));
  document.addEventListener("keydown",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!items.length||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable)return;
    if(e.key==="ArrowLeft"){e.preventDefault();go(current-1);}
    else if(e.key==="ArrowRight"){e.preventDefault();go(current+1);}
    else if(e.key==="Home"){e.preventDefault();go(0);}
    else if(e.key==="End"){e.preventDefault();go(items.length-1);}
  });
  render(requested());
})();
