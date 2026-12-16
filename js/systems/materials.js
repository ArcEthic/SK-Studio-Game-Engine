'use strict';
// PBR material presets.
function setMat(n){const o=selected;if(!o){toast('Select an object first.','error');return}let c=0;o.traverse(m=>{if(m.isMesh){const old=m.material;m.material=new THREE.MeshPhysicalMaterial(Object.assign({map:old.map||null,normalMap:old.normalMap||null},MAT[n]));if(old.dispose)old.dispose();c++}});toast(c?n+' applied.':'Selection has no mesh.',c?'success':'error')}
window.SK_CMDS=[['Environment: Studio lighting on',()=>{envOn=true;$$('skEnv').value='Studio'},'Scene'],['Environment: Off',()=>{envOn=false;$$('skEnv').value='Off'},'Scene'],['Toggle profiler overlay',()=>$$('skPF').click(),'View']].concat(Object.keys(MAT).map(n=>['Material: '+n,()=>setMat(n),'Material']));
