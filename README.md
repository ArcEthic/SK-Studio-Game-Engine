<div align="center">

# SK-Studio

**A zero-dependency, browser-based 3D game engine and scene editor built from first principles.**

Build 3D worlds, sculpt terrain, configure physics and gameplay logic, animate objects, design custom HUDs, and export a complete playable game as a single standalone `.html` file.

**[ 🏛️ Organization: ArcEthic ](https://arcethic.ct.ws/)** &nbsp;•&nbsp;
**[ 🧊 Built with Three.js r180 ](https://threejs.org)** &nbsp;•&nbsp;
**[ ⚡ Zero Dependencies ](#quick-start)** &nbsp;•&nbsp;
**[ 📄 License: MIT ](LICENSE)**

[Screenshots](#screenshots) · [Quick Start](#quick-start) · [Features](#features) · [Controls & Shortcuts](#controls--shortcuts) · [Architecture](#architecture) · [Exporting Games](#exporting-standalone-games) · [About ArcEthic](#about-arcethic)

</div>

---

## Overview

**SK-Studio** is an experimental, offline-ready 3D game development environment developed by [ArcEthic](https://arcethic.ct.ws/). Rather than relying on heavy build pipelines, package managers, or external servers, the entire studio runs directly in any modern browser with WebGL enabled.

Whether prototyping a 3D platformer, testing rigid-body physics, or importing `.glb` / `.vrm` characters with automatic procedural animations, SK-Studio provides a complete end-to-end workflow from blank viewport to a shareable single-file web build.

---
## Screenshots

<p align="center">
  <img src="https://github.com/user-attachments/assets/32d3135b-819e-45de-bf8b-1b0140e8b0b0" alt="SK-Studio 3D Scene Editor & Viewport" width="100%" />
</p>

| | |
| :---: | :---: |
| <img src="https://github.com/user-attachments/assets/25121d41-29ab-450a-a304-456b5514ea48" alt="Real-Time Particle Effects & Lighting" /> | <img src="https://github.com/user-attachments/assets/800b1c28-48dc-4034-8364-d616936364b0" alt="PBR Materials & Object Inspector" /> |
| <img src="https://github.com/user-attachments/assets/cc16bf71-4161-44ad-848a-b91c91f81961" alt="Terrain Sculpting & Physics" /> | <img src="https://github.com/user-attachments/assets/69576ff0-2e09-4f38-bc49-9dc209affc53" alt="Play Mode & HUD Builder" /> |


## Quick Start

No Node.js, `npm`, bundler, or local HTTP server is required.

```bash
git clone https://github.com/ArcEthic/SK-Studio-Game-Engine.git
cd SK-Studio-Game-Engine

```

1. Open the cloned `SK-Studio-Game-Engine` folder (or unzipped `SK-Studio` folder).
2. Double-click **`index.html`** to launch the studio in your browser.

> **Offline-Ready:** Three.js `r180`, loaders (`.glb`, `.gltf`, `.obj`, `.stl`, `.fbx`, `.vrm`, `.hdr`), and post-processing passes are bundled locally in `vendor/three.bundle.js`.

---

## Features

### World Building & Asset Pipeline
* **Create Library:** 30 built-in primitives, level blocks, lights, utilities, and particle emitters with instant search, category filters, and recent history.
* **Multi-Format Importing:** Drag and drop `.glb`, `.gltf`, `.vrm`, `.obj`, `.stl`, `.fbx`, `.hdr` environments, or `.scene.json` files directly into the viewport.
* **Terrain Sculpting:** Generate 3D terrain meshes and sculpt elevation in real time (`Alt` + drag) with automatic slope vertex coloring and solid ground collision.
* **Scene & Project Management:** Save and manage full projects (including imported binary meshes and textures) locally via IndexedDB, or export `.scene.json`, binary `.glb`, and `.png` screenshots.

### Physics, Gameplay & Character Control
* **Swept AABB Physics & Character Controller:** Built-in player controller (`WASD` + `Space`, `Shift` sprint, `C` crouch) featuring stair step-up climbing, coyote time, jump buffering, and dynamic box pushing.
* **Automatic Procedural Character Rigging:** Imported `.glb` and `.vrm` characters without embedded animation clips automatically receive procedural idle breathing, walking, jumping, and crouch poses.
* **No-Code Gameplay Roles:** Assign interactive roles to any object—coins, hazards, patrolling enemies, moving platforms, elevators, doors, checkpoints, and level goals—with built-in score and health tracking.
* **One-Click Starter Templates:** Load playable presets (*Platformer*, *Physics Playground*, *Crate Tower*) to test mechanics immediately.

### Rendering, Animation & UI
* **Post-Processing & Lighting:** Real-time Unreal Bloom, SMAA anti-aliasing, Ambient Occlusion (AO), ACES Filmic tone mapping, exponential fog, studio lighting presets, custom HDRI skyboxes, and a live FPS/draw-call profiler.
* **PBR Material Presets & Maps:** Apply physical presets (chrome, gold, glass, wood, emissive neon) or load custom albedo, normal, roughness, and metalness texture maps with UV tiling.
* **Keyframe Timeline:** Animate object position, rotation, and scale with Hermite smoothstep easing, quaternion `slerp`, and one-click presets.
* **Scene-Serialized HUD Builder:** Design custom text labels, score counters, health bars, and crosshairs directly inside the editor.

### Studio Workflow
* **Dockable Workspace:** Resize panels smoothly via splitters, double-click headers to collapse, or switch to distraction-free viewport-only mode (`Ctrl+\`).
* **Command Palette (`Ctrl+K`):** Fuzzy-search and trigger any editor tool, preset, material, or layout action from the keyboard.
* **Visual Undo History:** Inspect and jump across up to 30 scene snapshots with automatic human-readable change summaries.

---

## Controls & Shortcuts

### Viewport Navigation

| Input | Action |
| --- | --- |
| `Alt` + Left Drag | Orbit camera |
| `Alt` + Middle / Right Drag | Pan camera |
| Scroll Wheel | Zoom camera |
| Hold Right-Click + `WASD` / `Q` `E` | First-person fly camera (`Shift` to boost) |
| `F` | Frame selected object(s) |
| `Numpad 1` / `3` / `7` / `0` | Front / Right / Top / Reset view |

### Editing & Tools

| Shortcut | Action |
| --- | --- |
| `Ctrl+K` / `Ctrl+P` | Open Command Palette |
| `W` / `E` / `R` | Translate / Rotate / Scale gizmo |
| `X` | Toggle World / Local gizmo space |
| `Ctrl+D` | Duplicate selected object(s) |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo |
| `Delete` / `Backspace` | Delete selected object(s) |
| `Alt` + Drag *(on Terrain)* | Sculpt terrain up (`Alt+Shift` to lower) |

### Panels & Play Mode

| Shortcut | Action |
| --- | --- |
| `Alt+1` / `2` / `3` / `4` | Toggle Hierarchy / Inspector / Bottom Panel / Toolbar |
| `Alt+H` / `Alt+T` / `Alt+U` | Toggle History / Timeline / UI Builder |
| `Ctrl+\` | Toggle Viewport-Only mode |
| `Space` *(in Edit Mode)* | Start Play mode |
| `WASD` + `Space` *(in Play Mode)* | Move and jump (`Shift` sprint, `C` crouch) |
| `Esc` *(in Play Mode)* | Stop Play mode and reset scene |

---

## Architecture

SK-Studio uses a lightweight, two-tier vanilla JavaScript architecture. Scripts are loaded sequentially by `index.html` into a shared global namespace (`window.SK`), allowing higher-level modules to extend the core editor loop non-destructively without build-tool overhead.

```text
SK-Studio/
├── index.html                 # Entry point & sequential script loader
├── css/
│   ├── base.css               # Core CSS Grid layout, panels, and player mode
│   ├── theme.css              # Flat dark studio color system
│   └── workspace.css          # Resizable docking splitters & floating overlays
├── vendor/
│   └── three.bundle.js        # Bundled Three.js r180, loaders, FX & VRM support
├── js/
│   ├── data/                  # Object catalog, material & particle presets
│   ├── core/                  # Base editor: scene setup, hierarchy, inspector, IO, exporter
│   ├── engine/                # Pro layer: swept physics, IndexedDB projects, multi-select, modals
│   ├── render/                # Post-processing pipeline (Bloom, SMAA, tone mapping, fog)
│   ├── systems/               # Terrain sculpting, timeline, UI builder, gameplay logic, commands
│   └── ui/                    # Docking layout manager & Ctrl+K command palette
└── tools/                     # Reference scripts for building the vendor bundle
```

> **Contributor Note:** Because modules share a single global scope and chain onto `SK.tick` and `window.SK_CMDS`, preserve the script load order in `index.html` when adding new systems.

---

## Exporting Standalone Games

Clicking **Export Web Game** compiles your active scene—including geometry, materials, terrain collision, physics, character controller, gameplay triggers, particles, animations, HUD layout, and bloom—into a single portable `.game.html` file.

* **Zero Server Needed to Share:** Send the `.game.html` file directly to players or host it on any static web host.
* **CDN Runtime:** While the SK-Studio editor runs 100% offline, exported `.game.html` builds load Three.js from a public CDN and require an internet connection when played.

---

## Known Limitations

* **Collision Geometry:** Physics collisions use Axis-Aligned Bounding Boxes (AABB) alongside heightfield terrain sampling; complex rotated ramps or concave meshes are approximated as boxes.
* **Export Feature Parity:** Ambient occlusion (AO) and spatial audio nodes attached in the editor are not included in standalone `.game.html` exports, and editor audio clips are not persisted inside project saves.
* **Dynamic Lighting:** Real-time shadows and HDRI environment maps are supported; baked lightmaps and node-based visual scripting are not yet implemented.

---

## About ArcEthic

**SK-Studio** is built by **[ArcEthic](https://arcethic.ct.ws/)**, an independent Research & Development (R&D) lab building foundational software, developer tools, and experimental systems across domains.

> *"Great systems don't just automate work—they expand what people can do."*

* **Website:** [arcethic.ct.ws](https://arcethic.ct.ws/)
* **GitHub:** [@ArcEthic](https://github.com/ArcEthic)
* **Hugging Face:** [huggingface.co/ArcEthic](https://huggingface.co/ArcEthic)
* **Contact:** [arcethic.official@gmail.com](mailto:arcethic.official@gmail.com)

---

## License

Released under the [MIT License](LICENSE). See `LICENSE` for details.


