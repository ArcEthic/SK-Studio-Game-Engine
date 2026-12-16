# Vendor bundle (optional, developers only)

You do not need anything in this folder to run SK-Studio.

`vendor/three.bundle.js` was produced from `tools/vendor/entry.js`, which imports Three.js 0.180, its loaders and post-processing passes, and `@pixiv/three-vrm`, then exposes them as globals for the plain scripts.

To rebuild it (only if you want to change the library version):

```bash
npm install three@0.180.0 @pixiv/three-vrm esbuild
npx esbuild tools/vendor/entry.js --bundle --format=iife --minify --outfile=vendor/three.bundle.js
```
