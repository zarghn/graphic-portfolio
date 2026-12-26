"""
Batch glTF/GLB exporter for studio desk props.

Usage:
  blender --background desk_scene.blend --python pipeline/blender/export_desk_props.py -- --out public/assets/models
"""

from __future__ import annotations

import argparse
import os
import sys

try:
    import bpy  # type: ignore
except ImportError:
    bpy = None


def parse_args(argv: list[str]) -> argparse.Namespace:
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    parser = argparse.ArgumentParser(description="Export selected Blender collection to Draco-compressed GLB")
    parser.add_argument("--collection", default="StudioProps", help="Collection name to export")
    parser.add_argument("--out", default="public/assets/models", help="Output directory")
    parser.add_argument("--draco", action="store_true", default=True, help="Enable Draco mesh compression")
    return parser.parse_args(argv)


def prepare_meshes(collection_name: str) -> list:
    col = bpy.data.collections.get(collection_name)
    if col is None:
        raise RuntimeError(f"Collection '{collection_name}' not found in blend file")

    bpy.ops.object.select_all(action="DESELECT")
    exported = []
    for obj in col.objects:
        if obj.type != "MESH":
            continue
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        # freeze scale/rot so Three.js bounding boxes match Blender units 1:1
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        exported.append(obj)
    return exported


def main() -> None:
    if bpy is None:
        print("Run this script inside Blender: blender --background scene.blend --python pipeline/blender/export_desk_props.py")
        sys.exit(1)

    args = parse_args(sys.argv)
    os.makedirs(args.out, exist_ok=True)
    meshes = prepare_meshes(args.collection)
    out_file = os.path.join(args.out, f"{args.collection.lower()}.glb")

    bpy.ops.export_scene.gltf(
        filepath=out_file,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_draco_mesh_compression_enable=args.draco,
        export_draco_mesh_compression_level=6,
    )
    print(f"Exported {len(meshes)} meshes -> {out_file}")


if __name__ == "__main__":
    main()
