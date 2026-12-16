'use strict';
// Game templates and HDRI loading.
const PH=(t,b)=>({type:t,bounce:b||0,layer:1,mask:255}),bx=(w,h,d,c)=>skMesh(new THREE.BoxGeometry(w,h,d),c);
function put(o,n,x,y,z,ph,mv){o.position.set(x,y,z);o.name=n;o.castShadow=o.receiveShadow=true;if(ph)o.userData.phys=ph;if(mv)o.userData.mover=mv;o.userData.createdBy='SK-Studio';scene.add(o);return o}
const player=(x,y,z)=>put(skMesh(new THREE.CapsuleGeometry(.4,.8,8,16),0x4c9aff),'Player',x,y,z,PH('character'));
const done=n=>{renderHierarchy();toast(n+' template added. Press Play (WASD + Space).','success')};
const SK_TEMPLATES={Platformer(){if(isPlaying){toast('Stop Play mode first.','error');return}put(bx(30,1,30,0x5b6b7f),'Ground',0,-.5,0,PH('static'));
[[5,1,0,4,4],[9,2.2,3,4,3],[4,3.6,7,3,3],[-4,1.4,5,4,4],[-8,3,0,3,3],[0,4.5,-6,5,3]].forEach((q,i)=>{put(bx(q[3],.5,q[4],i%2?0x6fd08c:0x7fb4ff),'Platform '+(i+1),q[0],q[1],q[2],PH('static'));const c=put(skMesh(new THREE.TorusGeometry(.3,.08,12,24),0xffd34d),'Coin '+(i+1),q[0],q[1]+1.2,q[2],null,{kind:'bob',amp:.2,speed:3});c.userData.trig={kind:'coin'}});
put(bx(3,.4,3,0xe6c46a),'Moving Platform',-2,2.4,-3,PH('static'),{kind:'slide',axis:'x',amp:4,speed:1.2});const gl=put(bx(1,1,1,0x6fd08c),'Goal',0,5.5,-6,null,{kind:'bob',amp:.15,speed:2});gl.userData.trig={kind:'goal'};const hz=put(bx(3,.2,3,0xff4d4d),'Hazard',9,.1,-3);hz.userData.trig={kind:'hazard'};const ck=put(bx(1,.2,1,0x4c9aff),'Checkpoint',9,2.55,3);ck.userData.trig={kind:'checkpoint'};player(0,1,3);done('Platformer')},
'Physics playground'(){if(isPlaying){toast('Stop Play mode first.','error');return}put(bx(30,1,30,0x4a5568),'Ground',0,-.5,0,PH('static'));
[[0,.75,-6,12,1.5,.5],[0,.75,6,12,1.5,.5],[-6,.75,0,.5,1.5,12],[6,.75,0,.5,1.5,12]].forEach((w,i)=>put(bx(w[3],w[4],w[5],0x718096),'Wall '+(i+1),w[0],w[1],w[2],PH('static')));
for(let i=0;i<14;i++)put(skMesh(new THREE.SphereGeometry(.45,24,16),[0xff8f8f,0xffc36d,0x8fe0a0,0x7fb4ff][i%4]),'Ball '+(i+1),(Math.random()-.5)*8,3+i*.9,(Math.random()-.5)*8,PH('dynamic',.7));
for(let i=0;i<6;i++)put(bx(1,1,1,0xb79bff),'Crate '+(i+1),(Math.random()-.5)*6,1+i*1.2,(Math.random()-.5)*6,PH('dynamic',.15));player(0,1,9);done('Physics playground')},
'Crate tower'(){if(isPlaying){toast('Stop Play mode first.','error');return}put(bx(30,1,30,0x4a5568),'Ground',0,-.5,0,PH('static'));
for(let y=0;y<6;y++)for(let x=0;x<6-y;x++)put(bx(1,1,1,y%2?0xffc36d:0xff8f8f),'Crate',x-(5-y)/2,.5+y,-4,PH('dynamic',.1));player(0,1,6);done('Crate tower')}};
const loadHDRI=()=>{const i=document.createElement('input');i.type='file';i.accept='.hdr';i.onchange=()=>{const f=i.files[0];if(!f)return;const u=URL.createObjectURL(f);new RGBELoader().load(u,t=>{t.mapping=THREE.EquirectangularReflectionMapping;const pm=new THREE.PMREMGenerator(renderer);envTex=pm.fromEquirectangular(t).texture;pm.dispose();t.dispose();URL.revokeObjectURL(u);envOn=true;scene.background=envTex;toast('HDRI loaded as sky and lighting.','success')},undefined,()=>toast('Could not read that .hdr file.','error'))};i.click()};
