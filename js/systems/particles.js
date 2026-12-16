'use strict';
// Particle emitters (fire, smoke, sparks, explosion).
let skDot=null;const EST=new WeakMap();
window.skEmitter=function skEmitter(k){const E=EM[k],N=E.n;if(!skDot){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.4,'#fff8');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,64,64);skDot=new THREE.CanvasTexture(c)}
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(N*3),3));
const o=new THREE.Points(geo,new THREE.PointsMaterial({size:E.size,map:skDot,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));
o.frustumCulled=false;o.userData.emitter=k;EST.set(o,{v:new Float32Array(N*3),l:Float32Array.from({length:N},()=>-Math.random()*E.life[1]),m:new Float32Array(N).fill(1)});return o}
const R_=(a,b)=>a+Math.random()*(b-a);
function emitStep(o,dt){const E=EM[o.userData.emitter],S=EST.get(o);if(!E){return}if(!S)return;const P=o.geometry.attributes.position,C=o.geometry.attributes.color;
for(let i=0;i<E.n;i++){S.l[i]-=dt;if(S.l[i]<=0&&S.l[i]>-900){if(S.l[i]<-E.life[1]*1.01&&S.m[i]===0){}
if(S.l[i]<=0){const ml=R_(E.life[0],E.life[1]);S.l[i]=ml;S.m[i]=ml;const sp=R_(E.spd[0],E.spd[1]);let dx,dy,dz;if(E.sph){dx=Math.random()-.5;dy=Math.random()-.5;dz=Math.random()-.5;const L=Math.hypot(dx,dy,dz)||1;dx/=L;dy/=L;dz/=L;dy=Math.abs(dy)*.8+.2}else{dx=(Math.random()-.5)*E.sp;dy=1;dz=(Math.random()-.5)*E.sp}
S.v[i*3]=dx*sp;S.v[i*3+1]=dy*sp;S.v[i*3+2]=dz*sp;P.setXYZ(i,0,0,0)}}
if(S.l[i]>0){S.v[i*3+1]+=E.g*dt;P.setXYZ(i,P.getX(i)+S.v[i*3]*dt,P.getY(i)+S.v[i*3+1]*dt,P.getZ(i)+S.v[i*3+2]*dt);const t=S.l[i]/S.m[i],f=o.userData.emitter==='smoke'?t*.5:t;C.setXYZ(i,E.c[0]*f,E.c[1]*f,E.c[2]*f)}else C.setXYZ(i,0,0,0)}
P.needsUpdate=C.needsUpdate=true}
