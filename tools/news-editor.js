"use strict";
(() => {
  const items=Array.isArray(window.BTA_NEWS)?window.BTA_NEWS.map(item=>({...item})):[];
  const $=id=>document.getElementById(id);
  let editing=-1;
  const fields={title:"title",date:"date",category:"category",body:"bodyText",image:"image",source:"source"};
  const status=msg=>{$("editorStatus").textContent=msg;};
  function reset(){editing=-1;$("editForm").reset();$("saveItem").textContent="కొత్త వార్తను జోడించండి";$("cancelEdit").hidden=true;}
  function edit(i){
    editing=i;Object.entries(fields).forEach(([key,id])=>{$(id).value=items[i][key]||"";});
    $("saveItem").textContent="మార్పులను సేవ్ చేయండి";$("cancelEdit").hidden=false;$("title").focus();
  }
  function draw(){
    const list=$("editorList");list.replaceChildren();
    if(!items.length){const p=document.createElement("p");p.textContent="వార్తలు లేవు.";list.append(p);}
    items.forEach((item,i)=>{
      const row=document.createElement("div");row.className="editor-item";
      const label=document.createElement("span");label.textContent=(i+1)+". "+item.title+(item.sample?" (నమూనా)":"");
      const actions=document.createElement("div");actions.style.display="flex";actions.style.gap="6px";actions.style.flexWrap="wrap";
      const update=document.createElement("button");update.type="button";update.textContent="మార్చు";update.addEventListener("click",()=>edit(i));
      const del=document.createElement("button");del.type="button";del.textContent="తొలగించు";
      del.addEventListener("click",()=>{if(confirm("ఈ వార్తను జాబితా నుండి తొలగించాలా?")){items.splice(i,1);reset();draw();status("మార్పులు డౌన్‌లోడ్ చేయండి.");}});
      actions.append(update,del);row.append(label,actions);list.append(row);
    });
  }
  $("editForm").addEventListener("submit",e=>{
    e.preventDefault();const entry={};Object.entries(fields).forEach(([key,id])=>{entry[key]=$(id).value.trim();});
    if(!entry.title||!entry.body){status("శీర్షిక, వార్త వివరాలు నమోదు చేయండి.");return;}
    entry.sample=false;
    if(editing>=0){items[editing]=entry;}else{items.unshift(entry);}
    reset();draw();status("వార్త జాబితాలో జోడించబడింది. వెబ్‌సైట్‌లో ప్రచురించడానికి news-data.js డౌన్‌లోడ్ చేయండి.");
  });
  $("cancelEdit").addEventListener("click",reset);
  $("downloadData").addEventListener("click",()=>{
    const code="// Latest news: newest items first.\nwindow.BTA_NEWS = "+JSON.stringify(items,null,2)+";\n";
    const url=URL.createObjectURL(new Blob([code],{type:"text/javascript;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="news-data.js";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
    status("డౌన్‌లోడ్ చేసిన ఫైల్‌ను పాత news-data.js స్థానంలో ఉంచండి. తరువాత వెబ్‌సైట్‌కు అప్‌లోడ్ చేయండి.");
  });
  draw();
})();
