'use strict';
// Particle emitter presets and PBR material presets.
const EM={fire:{n:140,size:.38,life:[.6,1.3],spd:[.9,1.8],sp:.3,g:2.4,c:[1,.5,.12]},smoke:{n:90,size:.7,life:[1.6,3],spd:[.4,.9],sp:.35,g:.7,c:[.32,.32,.36]},sparks:{n:120,size:.13,life:[.4,1.1],spd:[2,5],sp:1,g:-9,c:[1,.85,.3],sph:1},explosion:{n:220,size:.32,life:[.4,.95],spd:[3,7],sp:1,g:-2,c:[1,.5,.15],sph:1}};

const MAT={Chrome:{color:0xffffff,metalness:1,roughness:.05},Gold:{color:0xffc53d,metalness:1,roughness:.2},'Brushed steel':{color:0xb8bcc4,metalness:1,roughness:.4},Copper:{color:0xd9825b,metalness:1,roughness:.28},Wood:{color:0x8a5a34,metalness:0,roughness:.75},Rubber:{color:0x1c1c1e,metalness:0,roughness:.95},Plastic:{color:0xe84a5f,metalness:0,roughness:.35,clearcoat:1},Glass:{color:0xffffff,metalness:0,roughness:.03,transmission:1,thickness:.5,ior:1.5},'Neon glow':{color:0x111111,emissive:0x00e5ff,emissiveIntensity:3,roughness:.4}};
