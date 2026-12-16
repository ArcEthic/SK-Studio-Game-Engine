'use strict';
// Gameplay logic: coins, hazards, enemies, checkpoints, doors, goals, HUD.
const RS=new WeakMap(),vw=document.getElementById('viewportWrap'),hud=document.createElement('div');hud.id='skhud';vw.appendChild(hud);
let score=0,hp=100,cp=null,cool=0,won=false,wasP=false;
function trigStep(dt){let pl=null;scene.traverse(o=>{const u=o.userData;if(u&&u.phys&&u.phys.type==='character')pl=o;if(u&&(u.trig||(u.phys&&u.phys.type==='character'))&&!RS.has(o))RS.set(o,[o.position.clone(),o.quaternion.clone(),o.visible])});
if(!pl)return;cool=Math.max(0,cool-dt);const pb=new THREE.Box3().setFromObject(pl);
scene.traverse(o=>{const t=o.userData&&o.userData.trig;if(!t)return;const r=RS.get(o);
if(t.kind==='door'){const d=Math.hypot(pl.position.x-o.position.x,pl.position.z-o.position.z),ty=r[0].y+(d<3.5?3.2:0);o.position.y+=Math.sign(ty-o.position.y)*Math.min(Math.abs(ty-o.position.y),4*dt);return}
if(!o.visible)return;
if(t.kind==='enemy'){const dx=pl.position.x-o.position.x,dz=pl.position.z-o.position.z,L=Math.hypot(dx,dz);if(L>.3){o.position.x+=dx/L*(t.speed||2.5)*dt;o.position.z+=dz/L*(t.speed||2.5)*dt;o.rotation.y=Math.atan2(dx,dz)}}
if(!pb.intersectsBox(new THREE.Box3().setFromObject(o)))return;
if(t.kind==='coin'){o.visible=false;score++}
else if((t.kind==='hazard'||t.kind==='enemy')&&cool===0){hp-=t.kind==='enemy'?20:25;cool=.8}
else if(t.kind==='checkpoint'&&!(cp&&cp.src===o)){cp=o.position.clone().add(new THREE.Vector3(0,1.5,0));cp.src=o;toast('Checkpoint saved.','success')}
else if(t.kind==='goal'&&!won){won=true;toast('Level complete! Score: '+score,'success')}});
if(hp<=0){hp=100;pl.position.copy(cp||RS.get(pl)[0]);try{api.vel(pl).set(0,0,0)}catch(e){}toast('You died. Respawning.','error')}
hud.textContent='\u2665 '+Math.max(0,hp)+'     \u2605 '+score+(won?'     \u2714 COMPLETE':'')}
const t2=SK.tick;SK.tick=function(dt){t2(dt);if(isPlaying){if(!wasP){score=0;hp=100;cp=null;won=false;wasP=true}trigStep(Math.min(dt,.05));hud.style.display='block'}
else{if(wasP){wasP=false;scene.traverse(o=>{const r=RS.get(o);if(r){o.position.copy(r[0]);o.quaternion.copy(r[1]);o.visible=r[2];RS.delete(o)}})}hud.style.display='none'}};
const setTrig=t=>()=>{const o=selected;if(!o){toast('Select an object first.','error');return}if(t)o.userData.trig=t;else delete o.userData.trig;toast(t?'Logic set. Press Play to test.':'Logic removed.','success')};
const fxb=document.getElementById('fxToggle'),vt=document.getElementById('viewtools');if(fxb&&vt)vt.prepend(fxb);
const fxpn=document.getElementById('fxpanel');if(fxpn)vw.appendChild(fxpn);const pf=document.getElementById('skprof');if(pf)vw.appendChild(pf);
window.SK_CMDS=(window.SK_CMDS||[]).concat([['Logic: Collectible coin (+1 score)',setTrig({kind:'coin'}),'Logic'],['Logic: Hazard (damages player)',setTrig({kind:'hazard'}),'Logic'],['Logic: Enemy (chases and damages)',setTrig({kind:'enemy',speed:2.5}),'Logic'],['Logic: Checkpoint (respawn point)',setTrig({kind:'checkpoint'}),'Logic'],['Logic: Door (opens when player is near)',setTrig({kind:'door'}),'Logic'],['Logic: Goal (level complete)',setTrig({kind:'goal'}),'Logic'],['Logic: Remove',setTrig(null),'Logic']]);
