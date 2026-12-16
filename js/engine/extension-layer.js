'use strict';
// Pro extension layer: shared helpers for the modules below.
/* ================= PyLite Pro extension layer ================= */
const SRC='<!doctype html>\n'+document.documentElement.outerHTML;
const U=o=>o.userData||(o.userData={}),uid=()=>crypto.randomUUID(),ext=n=>n.split('.').pop().toLowerCase();
const skip=o=>!o||o===scene||o.userData?.editorOnly||o.userData?.editorMarker||o.userData?.editorGround;
const walk=(o,f)=>{for(const c of o.children){if(skip(c))continue;f(c);if(!c.userData.assetRoot)walk(c,f)}};
const isAnc=(a,b)=>{for(let p=b;p;p=p.parent)if(p===a)return true;return false};
const b64=b=>{let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const idb=(m,k,v)=>new Promise((res,rej)=>{const r=indexedDB.open('pylite',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onerror=()=>rej(r.error);r.onsuccess=()=>{const d=r.result,t=d.transaction('p',m==='get'||m==='all'?'readonly':'readwrite'),s=t.objectStore('p');const q=m==='get'?s.get(k):m==='all'?s.getAll():m==='put'?s.put(v,k):s.delete(k);t.oncomplete=()=>{d.close();res(q.result)};t.onerror=()=>rej(t.error)}});
const GAME=window.__PYLITE_GAME__;
let DB={assets:new Map()},P={id:uid(),name:'Untitled Project',v:2,created:Date.now(),scenes:[{id:uid(),name:'Main Scene',json:null}],cur:0,prefabs:[]};
let dirty=false,hist=[],hi=-1,last='',sceneId='',pressed=false,mods=false,tab='prims',snapOn=false,scr=[],mixers=[],spawned=[],time=0;
const reg=new Map(),multi=new Set(),comps={},vrms=[],vrmOf=new WeakMap(),clips=new WeakMap(),bhs=new Map();
const MODELS=['glb','gltf','vrm','obj','stl','fbx'],IMGS=['png','jpg','jpeg','webp'],AUD=['mp3','wav','ogg'];
const TPL=`// self = this object, api = engine API, THREE, log()
function onStart(){ }
function onUpdate(dt){
  self.rotation.y += dt;            // example: spin
  // if(api.keys.has('KeyE')) log('E pressed');
}
function onCollide(other){ }`;
const setTitle=()=>{$('projectTitle').textContent=`${projectName} / ${sceneName}${dirty?' ●':''}`};
const setDirty=v=>{dirty=v;setTitle()};
