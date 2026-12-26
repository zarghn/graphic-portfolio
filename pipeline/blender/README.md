# Blender Asset Pipeline

Scripts used to prepare 3D desk props and render camera turntable showcases outside the browser build:

- `export_desk_props.py` — applies object transforms and exports a selected collection to Draco-compressed `.glb`.
- `render_turntable.py` — animates a linear 360-degree camera rig and renders a 30fps MP4 reel.

Example:

```bash
blender --background studio.blend --python pipeline/blender/export_desk_props.py -- --collection StudioProps --out public/assets/models
```
