'use strict';
// Global editor state, DOM handles and logging helpers.
const $ = id => document.getElementById(id);
const viewport = $('viewport');
const logBox = $('consoleLines');
let scene, camera, renderer, orbit, transform, grid, axes, selected = null;
let activeTool='select', isPlaying=false, playSnapshot=null, showGrid=true, showAxes=false, wireframe=false;
let projectName='Untitled Project', sceneName='Main Scene', objectSerial=0, frameCount=0, fps=60, lastFpsTime=performance.now();
let assets=[], importedObjectRoots=new Set(), runningAnimations=new Map(), keysDown=new Set(), modalResolve=null, playTransforms=null;
const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const tempV = new THREE.Vector3();

function log(message,type='info'){
  const row=document.createElement('div');row.className='logline '+type;row.textContent=`[${new Date().toLocaleTimeString()}] ${message}`;logBox.appendChild(row);logBox.scrollTop=logBox.scrollHeight;
  if(logBox.children.length>300)logBox.firstElementChild.remove();
}
function toast(message,type='success'){
  const el=document.createElement('div');el.className='toast '+type;el.textContent=message;$('toastwrap').appendChild(el);setTimeout(()=>el.remove(),3500);
}
function status(message){$('statusMessage').textContent=message;}
function confirmModal(title,message,okText='Continue'){
  $('modalTitle').textContent=title;$('modalMessage').textContent=message;$('modalOK').textContent=okText;$('modalback').classList.add('show');
  return new Promise(resolve=>{modalResolve=resolve;});
}
$('modalCancel').onclick=()=>{$('modalback').classList.remove('show');modalResolve?.(false);modalResolve=null;};
$('modalOK').onclick=()=>{$('modalback').classList.remove('show');modalResolve?.(true);modalResolve=null;};
