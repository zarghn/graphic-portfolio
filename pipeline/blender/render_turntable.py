"""
Renders a 5-second 360-degree camera showcase reel for 3D environment assets.

Usage:
  blender --background scene.blend --python pipeline/blender/render_turntable.py -- --out renders/turntable.mp4
"""

from __future__ import annotations

import argparse
import math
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
    parser = argparse.ArgumentParser(description="Render 360 turntable camera orbit")
    parser.add_argument("--out", default="renders/turntable.mp4")
    parser.add_argument("--frames", type=int, default=150)
    parser.add_argument("--fps", type=int, default=30)
    parser.add_argument("--radius", type=float, default=6.2)
    parser.add_argument("--height", type=float, default=2.4)
    return parser.parse_args(argv)


def main() -> None:
    if bpy is None:
        print("Run this script inside Blender: blender --background scene.blend --python pipeline/blender/render_turntable.py")
        sys.exit(1)

    args = parse_args(sys.argv)
    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)

    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = args.frames
    scene.render.fps = args.fps
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.filepath = args.out

    cam = scene.camera
    if cam is None:
        raise RuntimeError("Active scene has no camera")

    pivot = bpy.data.objects.new("TurntablePivot", None)
    scene.collection.objects.link(pivot)
    pivot.location = (0.0, 0.0, 0.5)

    cam.parent = pivot
    cam.location = (0.0, -args.radius, args.height)

    track = cam.constraints.new(type="TRACK_TO")
    track.target = pivot
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"

    pivot.rotation_euler = (0.0, 0.0, 0.0)
    pivot.keyframe_insert(data_path="rotation_euler", frame=1)
    pivot.rotation_euler = (0.0, 0.0, math.tau)
    pivot.keyframe_insert(data_path="rotation_euler", frame=args.frames + 1)

    if pivot.animation_data and pivot.animation_data.action:
        for fcurve in pivot.animation_data.action.fcurves:
            for kp in fcurve.keyframe_points:
                kp.interpolation = "LINEAR"

    bpy.ops.render.render(animation=True)
    print(f"Rendered turntable reel -> {args.out}")


if __name__ == "__main__":
    main()
