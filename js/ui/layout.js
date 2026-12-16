// Dockable panel layout, resizable splitters and the Ctrl+K command palette.
(function(){
const $=i=>document.getElementById(i),R=document.documentElement.style,app=$('app'),ws=$('workspace'),center=document.querySelector('.center');
let S={lw:268,rw:300,bh:130,ah:235,cl:0,cr:0,cb:0,cn:0};
try{Object.assign(S,JSON.parse(localStorage.getItem('sk.layout')||'{}'))}catch(e){}
let raf=0;const poke=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))};
function apply(save){R.setProperty('--lw',(S.cl?0:S.lw)+'px');R.setProperty('--rw',(S.cr?0:S.rw)+'px');R.setProperty('--bh',(S.cb?0:S.bh)+'px');
$('assetPanel').style.height=S.ah+'px';['cl','cr','cb','cn'].forEach(k=>app.classList.toggle(k,!!S[k]));
document.querySelectorAll('.dock button').forEach(b=>b.classList.toggle('on',!S[b.dataset.k]));
if(save!==false)try{localStorage.setItem('sk.layout',JSON.stringify(S))}catch(e){}poke()}
const mk=(id,cls,par,before)=>{const d=document.createElement('div');d.id=id;d.className=cls;before?par.insertBefore(d,before):par.appendChild(d);return d};
function drag(el,fn,col){el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('drag');document.body.style.userSelect='none';
const mv=ev=>{fn(ev);apply(false)},up=()=>{el.classList.remove('drag');document.body.style.userSelect='';el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);apply()};
el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up)})}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sL=mk('spL','sp v',ws),sR=mk('spR','sp v',ws),sB=mk('spB','sp h',center);
const head2=$('assetPanel').previousElementSibling,sA=mk('spA','',$('left'),head2);
drag(sL,e=>{S.cl=0;S.lw=cl(e.clientX-ws.getBoundingClientRect().left,160,Math.min(640,innerWidth-420))});
drag(sR,e=>{S.cr=0;S.rw=cl(ws.getBoundingClientRect().right-e.clientX,200,Math.min(640,innerWidth-420))});
drag(sB,e=>{S.cb=0;S.bh=cl(center.getBoundingClientRect().bottom-e.clientY,60,center.clientHeight-120)});
drag(sA,e=>{const r=$('left').getBoundingClientRect();S.ah=cl(r.bottom-e.clientY-0,60,r.height-220)});
sL.ondblclick=()=>{S.cl^=1;apply()};sR.ondblclick=()=>{S.cr^=1;apply()};sB.ondblclick=()=>{S.cb^=1;apply()};
const dock=document.createElement('div');dock.className='dock';
[['cl','◧ Hierarchy','Toggle hierarchy (Alt+1)'],['cr','◨ Inspector','Toggle inspector (Alt+2)'],['cb','⬓ Bottom','Toggle bottom panel (Alt+3)'],['cn','▭ Toolbar','Toggle toolbar (Alt+4)']].forEach(([k,t,h])=>{const b=document.createElement('button');b.textContent=t;b.title=h;b.dataset.k=k;b.onclick=()=>{S[k]^=1;apply()};dock.appendChild(b)});
$('statusbar').appendChild(dock);
const focus=()=>{const all=S.cl&&S.cr&&S.cb&&S.cn;['cl','cr','cb','cn'].forEach(k=>S[k]=all?0:1);apply()};
const preset=(o)=>()=>{Object.assign(S,{cl:0,cr:0,cb:0,cn:0},o);apply()};
const layouts=[['Layout: Default',preset({lw:268,rw:300,bh:130,ah:235})],['Layout: Wide viewport',preset({lw:200,rw:240,bh:90,ah:160})],['Layout: Inspector focus',preset({lw:200,rw:440,bh:130})],['Layout: Viewport only (Ctrl+\\)',()=>{['cl','cr','cb','cn'].forEach(k=>S[k]=1);apply()}],['Layout: Reset',preset({lw:268,rw:300,bh:130,ah:235})]];
const pal=document.createElement('div');pal.id='pal';pal.innerHTML='<div id="palbox"><input id="palin" placeholder="Type a command…  (Ctrl+K)" autocomplete="off"><div id="pallist"></div></div>';document.body.appendChild(pal);
let items=[],idx=0;
function build(){const c=[];document.querySelectorAll('#topbar button,#toolbar button,.tree-footer button,#viewtools button').forEach(b=>{const t=(b.title||b.textContent||'').trim().replace(/\s+/g,' ');if(t&&!b.closest('.dock'))c.push([t,()=>b.click(),'Action'])});
layouts.forEach(l=>c.push([l[0],l[1],'Layout']));(window.SK_CMDS||[]).forEach(x=>c.push(x));c.push(['Toggle Render FX panel',()=>$('fxToggle')&&$('fxToggle').click(),'View']);return c}
function render(){const q=$('palin').value.toLowerCase().split(' ').filter(Boolean);items=build().filter(i=>q.every(w=>i[0].toLowerCase().includes(w))).slice(0,40);idx=Math.min(idx,Math.max(0,items.length-1));
$('pallist').innerHTML='';items.forEach((it,n)=>{const d=document.createElement('div');d.className=n===idx?'sel':'';d.innerHTML='<span></span><small>'+it[2]+'</small>';d.firstChild.textContent=it[0];d.onmousedown=e=>{e.preventDefault();run(n)};$('pallist').appendChild(d)})}
function run(n){const it=items[n];close();if(it)setTimeout(it[1],0)}
function open(){pal.classList.add('open');$('palin').value='';idx=0;render();$('palin').focus()}function close(){pal.classList.remove('open')}
pal.onmousedown=e=>{if(e.target===pal)close()};$('palin').oninput=()=>{idx=0;render()};
$('palin').onkeydown=e=>{if(e.key==='ArrowDown'){idx=Math.min(idx+1,items.length-1);render();e.preventDefault()}else if(e.key==='ArrowUp'){idx=Math.max(0,idx-1);render();e.preventDefault()}else if(e.key==='Enter')run(idx);else if(e.key==='Escape')close()};
addEventListener('keydown',e=>{const k=e.key;if((e.ctrlKey||e.metaKey)&&(k==='k'||k==='p')){e.preventDefault();pal.classList.contains('open')?close():open();return}
if((e.ctrlKey||e.metaKey)&&k==='\\'){e.preventDefault();focus();return}
if(e.altKey&&'1234'.includes(k)){e.preventDefault();const m={1:'cl',2:'cr',3:'cb',4:'cn'}[k];S[m]^=1;apply()}},true);
apply(false);
})();
