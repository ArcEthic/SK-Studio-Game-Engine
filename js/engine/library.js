'use strict';
// Library sidebar: Create, Assets, Prefabs and Scenes tabs.
/* ---- Library sidebar (drag tiles onto the canvas) ---- */
const skMesh=(g,c,ds)=>{const m=new THREE.Mesh(g,standardMat(c));if(ds)m.material.side=THREE.DoubleSide;return m};
let libQ='',libRecent=[];
function renderCreate(h){
 h.className='';h.innerHTML='';
 const q=document.createElement('input');q.className='libsearch';q.placeholder='Search objects…';q.value=libQ;q.setAttribute('aria-label','Search objects');
 const box=document.createElement('div');box.className='libsec';h.append(q,box);
 const make=p=>{const d=document.createElement('div');d.className='tile cr-tile cat-'+p[3];d.draggable=true;d.title='Click to add · drag into the viewport';
  d.innerHTML='<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(SKI[p[1]]||'')+'</svg></i><span></span>';d.lastChild.textContent=p[2];
  const use=()=>{libRecent=[p[0]].concat(libRecent.filter(x=>x!==p[0])).slice(0,6)};
  d.ondragstart=e=>{use();e.dataTransfer.setData('text/pylite',JSON.stringify({k:'prim',v:p[0]}));e.dataTransfer.effectAllowed='copy'};
  d.onclick=()=>{use();spawn({k:'prim',v:p[0]},new THREE.Vector3(0,0,0));if(!libQ)fill()};return d};
 const sec=(t,list)=>{if(!list.length)return;const hd=document.createElement('div');hd.className='libhead';hd.innerHTML='<span></span><em>'+list.length+'</em>';hd.firstChild.textContent=t;const g=document.createElement('div');g.className='libgrid';list.forEach(p=>g.appendChild(make(p)));box.append(hd,g)};
 function fill(){box.innerHTML='';const w=libQ.toLowerCase().split(' ').filter(Boolean);
  if(w.length){const r=PRIMS.filter(p=>w.every(x=>(p[2]+' '+p[3]).toLowerCase().includes(x)));sec('Results',r);if(!r.length)box.innerHTML='<div class="empty-state">No matches.</div>';return}
  sec('Recent',libRecent.map(k=>PRIMS.find(p=>p[0]===k)).filter(Boolean));
  ['Shapes','Polyhedra','Level','Lights','Effects','Utility'].forEach(c=>sec(c,PRIMS.filter(p=>p[3]===c)))}
 q.oninput=()=>{libQ=q.value;fill()};fill()}
const uses=id=>{let n=0;scene.traverse(o=>{if(o.userData?.assetId===id||o.userData?.mapAsset===id)n++});return n};
function renderLib(){const h=$('assetList');if(!h)return;h.innerHTML='';h.className=tab==='scenes'?'':'libgrid';$('assetDrop').classList.toggle('hide',tab!=='assets');
 const tile=(ic,lab,pl,tip,bg)=>{const d=document.createElement('div');d.className='tile';d.draggable=true;d.title=tip||lab;d.innerHTML='<i></i><span></span>';d.firstChild.textContent=ic;if(bg){d.firstChild.style.cssText=`background:url(${bg}) center/cover;color:transparent`}d.lastChild.textContent=lab;d.ondragstart=e=>{e.dataTransfer.setData('text/pylite',JSON.stringify(pl));e.dataTransfer.effectAllowed='copy'};d.onclick=()=>spawn(pl,new THREE.Vector3(0,0,0));h.appendChild(d)};
 if(tab==='prims')renderCreate(h);
 if(tab==='assets'){if(!DB.assets.size)h.innerHTML='<div class="empty-state" style="grid-column:1/-1">No assets. Import .glb .vrm .obj .fbx .stl, images or audio.</div>';DB.assets.forEach(a=>tile(a.ext==='vrm'?'☺':a.type==='Image'?'▧':a.type==='Audio'?'♫':'◈',a.name,{k:'asset',v:a.id},`${a.name} · ${formatBytes(a.size)} · used ×${uses(a.id)}\nID ${a.id}`,a.type==='Image'?aUrl(a):0))}
 if(tab==='prefabs'){if(!P.prefabs.length)h.innerHTML='<div class="empty-state" style="grid-column:1/-1">Select an object and press ⧉ Prefab.</div>';P.prefabs.forEach((p,i)=>tile('⬡',p.name,{k:'prefab',v:i}))}
 if(tab==='scenes'){P.scenes.forEach((s,i)=>{const r=document.createElement('div');r.className='tree-row'+(i===P.cur?' selected':'');r.innerHTML='<span class="objicon">▤</span><span class="objname"></span><span class="eye">✎</span><span class="eye">✕</span>';r.children[1].textContent=s.name;r.onclick=()=>switchScene(i);r.children[2].onclick=e=>{e.stopPropagation();const n=prompt('Scene name',s.name);if(n){s.name=n;if(i===P.cur)sceneName=n;setTitle();renderLib()}};r.children[3].onclick=e=>{e.stopPropagation();if(P.scenes.length<2)return;P.scenes.splice(i,1);if(P.cur>=i)P.cur=Math.max(0,P.cur-(P.cur===i?0:1));if(i===P.cur||true){loadJson(P.scenes[P.cur].json);sceneName=P.scenes[P.cur].name}setDirty(true);renderLib()};h.appendChild(r)});const b=button('＋ Add scene',()=>{P.scenes[P.cur].json=pack(scene);P.scenes.push({id:uid(),name:'Scene '+(P.scenes.length+1),json:null});switchScene(P.scenes.length-1)});b.style.marginTop='6px';b.style.width='100%';h.appendChild(b)}}
renderAssetList=renderLib;recordAsset=()=>{};
async function spawn(it,pt,hit){const cp=camera.position.clone(),ct=orbit.target.clone();let o;
 try{if(it.k==='prim')o=addObject(it.v);else if(it.k==='prefab'){o=await unpack(P.prefabs[it.v].json);scene.add(o)}else{const a=DB.assets.get(it.v);if(a.type==='Image'){if(hit?.object?.material)applyTex(hit.object,a);else toast('Drop images onto a mesh to texture it','error');return}if(a.type==='3D Model'){o=await instAsset(a);scene.add(o)}else return}}catch(e){log(e.message,'error');return}
 if(!o)return;o.position.x=pt.x;o.position.z=pt.z;const b=new THREE.Box3().setFromObject(o);if(o.isLight||o.isCamera||b.isEmpty())o.position.y=pt.y+3;else o.position.y+=pt.y-b.min.y;camera.position.copy(cp);orbit.target.copy(ct);orbit.update();selectObject(o);renderHierarchy();log(`Dropped ${o.name}.`,'success')}
