'use strict';
// Asset database, pack/unpack and prefabs.
/* ---- Asset database, pack/unpack, prefabs ---- */
async function regAsset(f){const e=ext(f.name),a={id:uid(),name:f.name,ext:e,type:MODELS.includes(e)?'3D Model':IMGS.includes(e)?'Image':AUD.includes(e)?'Audio':'File',size:f.size,buf:await f.arrayBuffer()};DB.assets.set(a.id,a);setDirty(true);renderLib();return a}
const aUrl=a=>a.url||(a.url=URL.createObjectURL(new Blob([a.buf])));
async function instAsset(a){let o;const e=a.ext,b=a.buf;
 if(['glb','gltf','vrm'].includes(e)){const l=new GLTFLoader();let V;if(e==='vrm'){V=await Promise.resolve(window.VRMLib);l.register(p=>new V.VRMLoaderPlugin(p))}
  const g=await l.parseAsync(b.slice(0),'');
  if(e==='vrm'&&g.userData.vrm){const v=g.userData.vrm;V.VRMUtils.removeUnnecessaryVertices?.(g.scene);V.VRMUtils.rotateVRM0?.(v);o=v.scene;o.traverse(m=>{m.frustumCulled=false});const h=v.humanoid,L=h?.getNormalizedBoneNode('leftUpperArm'),R=h?.getNormalizedBoneNode('rightUpperArm');if(L)L.rotation.z=-1.2;if(R)R.rotation.z=1.2;if(v.lookAt)v.lookAt.target=camera;vrmOf.set(o,v);vrms.push(v);v.update(0)}
  else{o=g.scene;if(g.animations.length)clips.set(o,g.animations)}}
 else if(e==='obj')o=new OBJLoader().parse(new TextDecoder().decode(b));
 else if(e==='stl')o=new THREE.Mesh(new STLLoader().parse(b.slice(0)),standardMat(0xa6b9d1));
 else if(e==='fbx')o=new FBXLoader().parse(b.slice(0),'');
 else throw new Error('Unsupported model type .'+e);
 o.name=a.name.replace(/\.[^.]+$/,'');o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});Object.assign(U(o),{assetId:a.id,assetRoot:true});return o}
importModel=async function(f){status('Importing '+f.name+'…');try{const a=await regAsset(f),o=await instAsset(a);scene.add(o);selectObject(o);frameSelected(false);renderHierarchy();log(`Imported ${f.name} (asset ${a.id.slice(0,8)}).`,'success');toast('Imported '+f.name)}catch(e){log('Import failed: '+e.message,'error');toast('Import failed: '+e.message,'error')}};
importAsset=async function(f){if(MODELS.includes(ext(f.name)))return importModel(f);await regAsset(f);toast('Asset added: '+f.name)};
function applyTex(m,a){new THREE.TextureLoader().load(aUrl(a),t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;forEachMaterial(m,x=>{x.map=t;x.needsUpdate=true});U(m).mapAsset=a.id})}
function pack(root){const c=root.clone(true);if(c.userData?.assetRoot)c.clear();const strip=p=>{for(const ch of [...p.children]){if(ch.userData?.editorOnly||ch.userData?.editorMarker||ch.userData?.editorGround)p.remove(ch);else if(ch.userData?.assetRoot)ch.clear();else strip(ch)}};strip(c);return c.toJSON()}
async function hydrate(root){const L=[];root.traverse(o=>{if(o.userData?.assetRoot)L.push(o)});
 for(const p of L){const a=DB.assets.get(p.userData.assetId);if(!a){p.userData.missing=true;log(`Missing asset for "${p.name}"`,'warn');continue}try{const n=await instAsset(a);n.name=p.name;n.position.copy(p.position);n.quaternion.copy(p.quaternion);n.scale.copy(p.scale);n.visible=p.visible;Object.assign(U(n),p.userData);if(p===root)root=n;else{const par=p.parent;par.add(n);par.remove(p)}}catch(e){log(`Could not rebuild "${p.name}": ${e.message}`,'error')}}
 root.traverse(o=>{const id=o.userData?.mapAsset;if(o.isMesh&&id&&DB.assets.get(id))applyTex(o,DB.assets.get(id))});return root}
const unpack=async j=>hydrate(new THREE.ObjectLoader().parse(j));
function savePrefab(){if(!selected)return toast('Select an object first','error');const n=prompt('Prefab name',selected.name);if(!n)return;P.prefabs.push({name:n,json:pack(selected)});setDirty(true);tab='prefabs';renderLib();toast('Prefab saved')}
