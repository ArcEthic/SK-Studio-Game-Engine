'use strict';
// Undo history panel.
const HL=new Map();
function histLabel(i){const cur=hist[i],c=HL.get(cur);if(c&&c.p===hist[i-1])return c.t;let t;if(i===0)t="Initial state";else{try{const A=JSON.parse(hist[i-1]),B=JSON.parse(cur),m=new Map(A.map(r=>[r[0],r])),add=[],ch=[],kinds=new Set();
B.forEach(r=>{const q=m.get(r[0]);if(!q){add.push(r[2]);return}m.delete(r[0]);const k=[];if(q[2]!==r[2])k.push("Renamed");if(q[3]!==r[3])k.push(r[3]?"Shown":"Hidden");if(q[4]+""!==r[4]+"")k.push("Moved");if(q[5]+""!==r[5]+"")k.push("Rotated");if(q[6]+""!==r[6]+"")k.push("Scaled");if(JSON.stringify(q[7])!==JSON.stringify(r[7]))k.push("Edited look");if(q[8]!==r[8])k.push("Edited properties");if(k.length){ch.push(r[2]);k.forEach(x=>kinds.add(x))}});
const del=[...m.values()].map(r=>r[2]);t=add.length?"Added "+(add.length>1?add.length+" objects":add[0]):del.length?"Deleted "+(del.length>1?del.length+" objects":del[0]):[...kinds].join(", ")+" "+(ch.length>1?ch.length+" objects":ch[0]||"")}catch(e){t="Change"}}
if(HL.size>400)HL.clear();HL.set(cur,{p:hist[i-1],t});return t}
const hpn=document.createElement('div');hpn.id='skhist';hpn.innerHTML='<div class="skph"><b>HISTORY</b><span id="skhc"></span></div><div id="skhl"></div>';document.getElementById('viewportWrap').appendChild(hpn);
let hkey="";
function histRender(){if(!hpn.classList.contains('open'))return;const key=hist.length+":"+hi+":"+hist[hi].length+":"+hist[0].length;if(key===hkey)return;hkey=key;const L=document.getElementById('skhl');L.innerHTML='';document.getElementById('skhc').textContent=(hi+1)+" / "+hist.length;
for(let i=hist.length-1;i>=0;i--){const d=document.createElement('div');d.className=i===hi?'cur':i>hi?'redo':'';d.innerHTML='<span></span><small>#'+(i+1)+'</small>';d.firstChild.textContent=histLabel(i);d.onclick=()=>{if(isPlaying){toast('Stop Play mode first.','error');return}hi=i;last=hist[i];restore(last);hkey=""};L.appendChild(d)}
const c=L.querySelector('.cur');if(c)c.scrollIntoView({block:'nearest'})}
setInterval(histRender,400);
const toggleHist=()=>{hpn.classList.toggle('open');hkey="";histRender()};
const hbtn=document.createElement('button');hbtn.textContent='History';hbtn.title='Undo history (Alt+H)';hbtn.onclick=toggleHist;const vt2=document.getElementById('viewtools');if(vt2)vt2.prepend(hbtn);
addEventListener('keydown',e=>{if(e.altKey&&(e.key==='h'||e.key==='H')){e.preventDefault();toggleHist()}});
window.SK_CMDS=(window.SK_CMDS||[]).concat([['History: Toggle undo history panel',toggleHist,'View']]);
