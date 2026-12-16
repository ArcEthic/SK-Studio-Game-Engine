'use strict';
// Profiler, studio environment lighting, snapping and the FX panel extras.
let pacc=0,skFps=60;const prof=document.createElement('div');prof.id='skprof';document.body.appendChild(prof);
let envTex=null,envOn=false,envI=1;
const SK=window.SK={envOn:()=>envOn,tick(dt){scene.traverse(o=>{if(o.userData&&o.userData.emitter)emitStep(o,Math.min(dt,.05))});
if(envOn){if(!envTex){const pm=new THREE.PMREMGenerator(renderer);envTex=pm.fromScene(new RoomEnvironment(),.04).texture;pm.dispose()}if(scene.environment!==envTex)scene.environment=envTex;scene.environmentIntensity=envI}else if(scene.environment===envTex&&envTex)scene.environment=null;
skFps+=(1/Math.max(dt,1e-4)-skFps)*.1;pacc+=dt;if(pacc>.4&&prof.style.display==='block'){pacc=0;const i=renderer.info;prof.textContent='FPS '+skFps.toFixed(0)+'\nDraw calls '+i.render.calls+'\nTriangles '+i.render.triangles.toLocaleString()+'\nGeometries '+i.memory.geometries+'  Textures '+i.memory.textures}}};
const fxp=document.getElementById('fxpanel');
fxp.insertAdjacentHTML('beforeend','<b style="display:block;margin-top:12px;padding-top:8px;border-top:1px solid #3a3a3f">SCENE</b><label>Environment <select id="skEnv"><option>Off</option><option>Studio</option></select></label><label>Env intensity <input type="range" id="skEI" min="0" max="3" step=".05" value="1"></label><label>Grid snap <select id="skGS"><option value="0">Off</option><option>0.25</option><option>0.5</option><option>1</option></select></label><label>Angle snap <select id="skAS"><option value="0">Off</option><option>5</option><option>15</option><option>45</option></select></label><label><input type="checkbox" id="skPF"> Profiler overlay</label>');
const $$=i=>document.getElementById(i);
$$('skEnv').onchange=e=>envOn=e.target.value==='Studio';$$('skEI').oninput=e=>envI=+e.target.value;
$$('skGS').onchange=e=>{const v=+e.target.value;transform.setTranslationSnap(v||null);transform.setScaleSnap(v?v/2:null)};
$$('skAS').onchange=e=>{const v=+e.target.value;transform.setRotationSnap(v?v*Math.PI/180:null)};
$$('skPF').onchange=e=>prof.style.display=e.target.checked?'block':'none';
