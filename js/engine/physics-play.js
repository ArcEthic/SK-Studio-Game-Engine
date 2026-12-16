'use strict';
// Physics, scripting, animation and the play loop.
/* ---- Physics, scripting, animation, play loop ---- */
const api={dt:0,time:0,keys:keysDown,get camera(){return camera},get scene(){return scene},log:(m)=>log(String(m)),
 find:n=>{let r;scene.traverse(o=>{if(!r&&o.name===n)r=o});return r},
 spawn:(t='cube')=>{const o=new THREE.Mesh(t==='sphere'?new THREE.SphereGeometry(.5,20,14):new THREE.BoxGeometry(1,1,1),standardMat(0xffffff));o.castShadow=true;scene.add(o);spawned.push(o);return o},
 destroy:o=>o.parent?.remove(o),vel:o=>U(o)._v||(U(o)._v=new THREE.Vector3()),
 raycast:(origin,dir,max=100)=>{const r=new THREE.Raycaster(origin,dir.clone().normalize(),0,max),ms=[];scene.traverse(o=>{if(o.isMesh&&o.visible&&!skip(o))ms.push(o)});return r.intersectObjects(ms,false)[0]||null},
 play:(o,n)=>{const c=clips.get(o)?.find(x=>x.name===n);if(!c)return;let m=mixers.find(x=>x.getRoot()===o);if(!m)mixers.push(m=new THREE.AnimationMixer(o));m.stopAllAction();m.clipAction(c).play()}};
function each(k,...a){for(const s of scr)try{s.h[k]?.(...a)}catch(e){log(`Script error in ${s.o.name}.${k}: ${e.message}`,'error');s.h[k]=0}}
function startScripts(){scr=[];mixers=[];scene.traverse(o=>{if(skip(o))return;const u=U(o);if(u.script)try{const f=new Function('self','api','THREE','log',u.script+'\n;return{onStart:typeof onStart=="function"?onStart:0,onUpdate:typeof onUpdate=="function"?onUpdate:0,onStop:typeof onStop=="function"?onStop:0,onCollide:typeof onCollide=="function"?onCollide:0}');scr.push({o,h:f(o,api,THREE,m=>log(String(m)))})}catch(e){log(`Script error in ${o.name}: ${e.message}`,'error')}
 if(u.comp&&comps[u.comp])try{scr.push({o,h:comps[u.comp](o,api)||{}})}catch(e){log('Component error: '+e.message,'error')}
 const c=clips.get(o);if(c?.length){const m=new THREE.AnimationMixer(o);m.clipAction(c[0]).play();mixers.push(m)}});each('onStart')}
function physStep(dt){const bs=[],fire=[];scene.traverse(o=>{if(!skip(o)&&o.userData.phys&&o.visible)bs.push(o)});
 for(const a of bs){const p=a.userData.phys;if(p.type==='static')continue;const v=api.vel(a);v.y-=9.81*dt;
  if(p.type==='character'){const K=c=>keysDown.has(c);let f=0,r=0;if(K('KeyW')||K('ArrowUp'))f++;if(K('KeyS')||K('ArrowDown'))f--;if(K('KeyD')||K('ArrowRight'))r++;if(K('KeyA')||K('ArrowLeft'))r--;
   const fw=new THREE.Vector3();camera.getWorldDirection(fw);fw.y=0;fw.normalize();const sd=new THREE.Vector3().crossVectors(fw,new THREE.Vector3(0,1,0)),d=fw.multiplyScalar(f).addScaledVector(sd,r);
   if(d.lengthSq()>0){d.normalize();v.x=d.x*5;v.z=d.z*5;a.rotation.y=Math.atan2(d.x,d.z)}else{v.x*=.8;v.z*=.8}if(K('Space')&&a.userData._g)v.y=6.5}
  a.position.addScaledVector(v,dt);a.userData._g=false;a.updateMatrixWorld(true);const A=new THREE.Box3().setFromObject(a);
  if(A.min.y<0){a.position.y-=A.min.y;if(v.y<0)v.y=-v.y*p.bounce;if(Math.abs(v.y)<.5)v.y=0;a.userData._g=true;v.x*=.98;v.z*=.98;a.updateMatrixWorld(true);A.setFromObject(a)}
  for(const b of bs){if(b===a)continue;const q=b.userData.phys;if(!(p.mask&q.layer))continue;const B=new THREE.Box3().setFromObject(b);if(!A.intersectsBox(B))continue;
   const o=[Math.min(A.max.x,B.max.x)-Math.max(A.min.x,B.min.x),Math.min(A.max.y,B.max.y)-Math.max(A.min.y,B.min.y),Math.min(A.max.z,B.max.z)-Math.max(A.min.z,B.min.z)],i=o.indexOf(Math.min(...o)),k='xyz'[i],s=(A.min[k]+A.max[k])<(B.min[k]+B.max[k])?-1:1,mv=q.type==='static'?1:.5;
   a.position[k]+=s*o[i]*mv;if(q.type!=='static')b.position[k]-=s*o[i]*mv;if(v[k]*s<0)v[k]=Math.abs(v[k])<.5?0:-v[k]*p.bounce;if(k==='y'&&s>0)a.userData._g=true;fire.push([a,b]);a.updateMatrixWorld(true);A.setFromObject(a)}}
 for(const[a,b]of fire)for(const s of scr)if(s.o===a)try{s.h.onCollide?.(b)}catch(e){log(e.message,'error')}}
const c2=new THREE.Clock();(function loop(){requestAnimationFrame(loop);const dt=Math.min(c2.getDelta(),.05);for(const v of vrms)if(v.scene.parent)v.update(dt);
 if(isPlaying){time+=dt;api.dt=dt;api.time=time;physStep(dt);each('onUpdate',dt);mixers.forEach(m=>m.update(dt))}boxes()})();
const _tp=togglePlay;togglePlay=function(f){const was=isPlaying;_tp(f);if(was===isPlaying)return;if(isPlaying){time=0;startScripts()}else{each('onStop');scr=[];mixers=[];spawned.forEach(o=>o.parent?.remove(o));spawned=[];scene.traverse(o=>{delete o.userData._v;delete o.userData._g});last=snap();hist[hi]=last}};
