'use strict';
// Renderer, camera, default lighting, ground, resize and the render loop.
function init(){
  scene=new THREE.Scene();scene.background=new THREE.Color('#202936');
  camera=new THREE.PerspectiveCamera(55,1,.1,2000);camera.position.set(8,6,10);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
  viewport.appendChild(renderer.domElement);
  orbit=new OrbitControls(camera,renderer.domElement);orbit.enableDamping=true;orbit.dampingFactor=.08;orbit.target.set(0,1,0);orbit.maxDistance=500;
  transform=new TransformControls(camera,renderer.domElement);transform.setSize(0.9);transform.addEventListener('dragging-changed',e=>{orbit.enabled=!e.value;});transform.addEventListener('objectChange',()=>{if(selected)updateInspectorFields();});
  transform.addEventListener('mouseUp',()=>{if(selected){refreshHierarchy();updateStats();}});
  transform.addEventListener('change',()=>{});markEditorOnly(transform.getHelper());scene.add(transform.getHelper());
  grid=new THREE.GridHelper(100,100,0x5b687b,0x374151);grid.position.y=0;grid.material.transparent=true;grid.material.opacity=.52;grid.material.depthWrite=false;grid.renderOrder=-1;markEditorOnly(grid);scene.add(grid);
  axes=new THREE.AxesHelper(2.5);axes.visible=showAxes;markEditorOnly(axes);scene.add(axes);
  addDefaultLighting(scene);addGround();
  bindEvents();resize();window.addEventListener('resize',resize);renderer.domElement.addEventListener('pointerdown',onViewportPointerDown);renderer.domElement.addEventListener('dblclick',()=>frameSelected());
  renderer.domElement.addEventListener('contextmenu',e=>e.preventDefault());setupDrop();renderHierarchy();refreshHierarchy();setTool('select');animate();
  log('SK-Studio initialized. Create a primitive or import a 3D model.','success');
  log('Tip: click an object to select it; use W/E/R to move, rotate, or scale.');
  updateStats();
}
function addDefaultLighting(target){
  const hemi=new THREE.HemisphereLight(0xc9ddff,0x4a4650,1.7);hemi.name='Sky & Ground Ambient';hemi.userData.editorDefault=true;target.add(hemi);
  const dir=new THREE.DirectionalLight(0xfff0d8,3.1);dir.name='Sun Light';dir.position.set(6,10,4);dir.castShadow=true;dir.shadow.mapSize.set(1024,1024);dir.shadow.camera.left=-18;dir.shadow.camera.right=18;dir.shadow.camera.top=18;dir.shadow.camera.bottom=-18;dir.shadow.bias=-.0002;dir.userData.editorDefault=true;target.add(dir);
}
function markEditorOnly(obj){obj.traverse?.(child=>{child.userData=child.userData||{};child.userData.editorOnly=true;});obj.userData=obj.userData||{};obj.userData.editorOnly=true;return obj;}
function addGround(){const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:0x343c48,roughness:1,metalness:0}));ground.name='Ground (Editor)';ground.rotation.x=-Math.PI/2;ground.position.y=-.03;ground.receiveShadow=true;ground.userData.editorGround=true;markEditorOnly(ground);ground.visible=true;scene.add(ground);}
function resize(){if(!renderer||!camera)return;const w=Math.max(2,viewport.clientWidth),h=Math.max(2,viewport.clientHeight);renderer.setSize(w,h,false);if(window.__fx)__fx.composer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();$('renderResolution').textContent=`${w} × ${h}`;}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);if(isPlaying)updateBehaviors(dt);if(window.SK)SK.tick(dt);orbit.update();if(window.__fx&&__fx.on){__fx.rp.scene=scene;__fx.rp.camera=camera;__fx.composer.render();}else renderer.render(scene,camera);frameCount++;const now=performance.now();if(now-lastFpsTime>500){fps=Math.round(frameCount*1000/(now-lastFpsTime));$('viewFps').textContent=fps+' FPS';frameCount=0;lastFpsTime=now;}}
