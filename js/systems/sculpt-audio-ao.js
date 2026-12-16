'use strict';
// Ambient occlusion, terrain sculpting and positional audio.
{const fxo=window.__fx;if(fxo){const w=Math.max(2,vw.clientWidth),h=Math.max(2,vw.clientHeight),ao=new GTAOPass(scene,camera,w,h);ao.enabled=false;fxo.composer.insertPass(ao,1);fxo.ao=ao;
const pre=fxo.composer.render.bind(fxo.composer);fxo.composer.render=function(d){ao.scene=scene;ao.camera=camera;pre(d)};
document.getElementById('fxpanel').insertAdjacentHTML('beforeend','<label><input type="checkbox" id="skAO"> Ambient occlusion (adds depth)</label>');
document.getElementById('skAO').onchange=e=>{ao.enabled=e.target.checked;if(e.target.checked){fxo.on=true;const b=document.getElementById('fxOn');if(b)b.checked=true}}}}
const rcs=new THREE.Raycaster(),mvv=new THREE.Vector2();let sculpting=false;
function sculptAt(e){const r=renderer.domElement.getBoundingClientRect();mvv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);rcs.setFromCamera(mvv,camera);const ts=[];scene.traverse(o=>{if(o.userData&&o.userData.terrain)ts.push(o)});const hit=rcs.intersectObjects(ts,false)[0];if(!hit)return;
const o=hit.object,P=o.geometry.attributes.position,C=o.geometry.attributes.color,lp=o.worldToLocal(hit.point.clone()),R=2.2,dir=e.shiftKey?-1:1;
for(let i=0;i<P.count;i++){const d=Math.hypot(P.getX(i)-lp.x,P.getZ(i)-lp.z);if(d<R){const y=P.getY(i)+Math.pow(Math.cos(d/R*Math.PI/2),2)*.12*dir,t=Math.min(1,Math.max(0,(y+1.5)/3.2)),k=t*t;P.setY(i,y);C.setXYZ(i,.22+.65*k,.5+.35*k,.2+.7*k)}}
P.needsUpdate=C.needsUpdate=true;o.geometry.computeVertexNormals();o.geometry.computeBoundingSphere()}
const cv=renderer.domElement;
cv.addEventListener('pointerdown',e=>{if(!e.altKey||isPlaying)return;e.stopImmediatePropagation();e.preventDefault();sculpting=true;cv.setPointerCapture(e.pointerId);sculptAt(e)},true);
cv.addEventListener('pointermove',e=>{if(sculpting){e.stopImmediatePropagation();sculptAt(e)}},true);
addEventListener('pointerup',()=>{sculpting=false});
let listener=null;const AU=new Map();
function attachSound(){const o=selected;if(!o){toast('Select an object first.','error');return}const i=document.createElement('input');i.type='file';i.accept='audio/*';
i.onchange=async()=>{const f=i.files[0];if(!f)return;try{if(!listener){listener=new THREE.AudioListener();camera.add(listener)}const buf=await listener.context.decodeAudioData(await f.arrayBuffer()),a=new THREE.PositionalAudio(listener);a.setBuffer(buf);a.setRefDistance(3);a.setRolloffFactor(1.5);a.setLoop(true);const old=AU.get(o);if(old&&old.isPlaying)old.stop();AU.set(o,a);toast('3D sound "'+f.name+'" attached. Plays in Play mode (not saved with the project).','success')}catch(err){toast('Could not decode that audio file.','error')}};i.click()}
const t3=SK.tick;SK.tick=function(dt){t3(dt);AU.forEach((a,o)=>{if(!o.parent){if(a.isPlaying)a.stop();AU.delete(o);return}
if(isPlaying){if(!a.isPlaying){try{listener.context.resume();a.play()}catch(e){}}o.updateWorldMatrix(true,false);a.position.setFromMatrixPosition(o.matrixWorld);a.updateMatrixWorld(true)}else if(a.isPlaying)a.stop()})};
window.SK_CMDS=(window.SK_CMDS||[]).concat([['Audio: Attach 3D sound to selected (looping)',attachSound,'Audio'],['Audio: Remove sound from selected',()=>{const a=selected&&AU.get(selected);if(a){if(a.isPlaying)a.stop();AU.delete(selected);toast('Sound removed.','success')}else toast('No sound on selection.','error')},'Audio']]);
