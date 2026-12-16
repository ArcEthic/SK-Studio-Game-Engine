'use strict';
// Post-processing: bloom, SMAA, tone mapping, fog.
/* ===== SK-Studio advanced rendering: bloom, SMAA, tone mapping, fog ===== */
(function(){
const w=Math.max(2,viewport.clientWidth),h=Math.max(2,viewport.clientHeight);
const composer=new EffectComposer(renderer);composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(w,h);
const rp=new RenderPass(scene,camera);composer.addPass(rp);
const bloom=new UnrealBloomPass(new THREE.Vector2(w,h),.4,.5,.85);composer.addPass(bloom);
composer.addPass(new OutputPass());composer.addPass(new SMAAPass());
const fx=window.__fx={composer,rp,bloom,on:false,setSize:()=>{}};
const tm={None:THREE.NoToneMapping,ACES:THREE.ACESFilmicToneMapping,Filmic:THREE.AgXToneMapping,Reinhard:THREE.ReinhardToneMapping};
const d=document.createElement('div');d.id='fxpanel';
d.innerHTML='<b>RENDER FX</b><label><input type="checkbox" id="fxOn"> Bloom + AA</label><label>Strength <input type="range" id="fxS" min="0" max="3" step=".05" value=".4"></label><label>Radius <input type="range" id="fxR" min="0" max="1" step=".05" value=".5"></label><label>Threshold <input type="range" id="fxT" min="0" max="1" step=".05" value=".85"></label><label>Tone map <select id="fxTM">'+Object.keys(tm).map(k=>'<option>'+k+'</option>').join('')+'</select></label><label>Exposure <input type="range" id="fxE" min=".2" max="3" step=".05" value="1"></label><label>Fog <input type="range" id="fxF" min="0" max=".1" step=".002" value="0"></label>';
document.body.appendChild(d);
const g=i=>document.getElementById(i);
g('fxOn').onchange=e=>fx.on=e.target.checked;
g('fxS').oninput=e=>bloom.strength=+e.target.value;g('fxR').oninput=e=>bloom.radius=+e.target.value;g('fxT').oninput=e=>bloom.threshold=+e.target.value;
g('fxTM').onchange=e=>{renderer.toneMapping=tm[e.target.value];scene.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)});};
g('fxE').oninput=e=>renderer.toneMappingExposure=+e.target.value;
g('fxF').oninput=e=>{const v=+e.target.value;scene.fog=v?new THREE.FogExp2(scene.background&&scene.background.isColor?scene.background:0xcfd8e6,v):null;};
const hb=document.createElement('button');hb.id='fxToggle';hb.textContent='FX';hb.onclick=()=>d.classList.toggle('open');document.body.appendChild(hb);
})();
