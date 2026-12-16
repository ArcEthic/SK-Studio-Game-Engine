'use strict';
// Terrain generator and motion behaviours (platforms, spinners, pickups).
window.skTerrain=function(){const g=new THREE.PlaneGeometry(24,24,96,96);g.rotateX(-Math.PI/2);const P=g.attributes.position,C=new Float32Array(P.count*3);
const h=(x,z)=>Math.sin(x*.35)*Math.cos(z*.3)*1.6+Math.sin(x*.9+z*.7)*.45+Math.sin(z*1.7-x*.4)*.2;
for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),e=Math.max(0,1-Math.hypot(x,z)/14),y=h(x,z)*(.4+.6*e),t=Math.min(1,Math.max(0,(y+1.5)/3.2)),k=t*t;P.setY(i,y);C.set([.22+.65*k,.5+.35*k,.2+.7*k],i*3)}
g.setAttribute('color',new THREE.BufferAttribute(C,3));g.computeVertexNormals();g.parameters=undefined;g.type="BufferGeometry";const m=skMesh(g,0xffffff);m.material.vertexColors=true;m.material.flatShading=false;m.userData.terrain=true;return m};
const BASE=new WeakMap();let mt=0;
const oldTick=SK.tick;SK.tick=function(dt){oldTick(dt);if(isPlaying)mt+=dt;scene.traverse(o=>{const m=o.userData&&o.userData.mover;if(isPlaying&&m){if(!BASE.has(o))BASE.set(o,[o.position.clone(),o.quaternion.clone()]);const b=BASE.get(o);
if(m.kind==='slide')o.position[m.axis]=b[0][m.axis]+Math.sin(mt*m.speed)*m.amp;else if(m.kind==='spin')o.rotation.y+=m.speed*dt;else if(m.kind==='bob'){o.position.y=b[0].y+Math.sin(mt*m.speed)*m.amp;o.rotation.y+=dt*2}}
else if(!isPlaying&&BASE.has(o)){const b=BASE.get(o);o.position.copy(b[0]);o.quaternion.copy(b[1]);BASE.delete(o)}});if(!isPlaying)mt=0};
const setMover=m=>()=>{const o=selected;if(!o){toast('Select an object first.','error');return}if(m)o.userData.mover=m;else delete o.userData.mover;toast(m?'Motion set. Press Play to see it.':'Motion removed.','success')};
