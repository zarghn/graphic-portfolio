// Centralized 3D room lighting presets (Lamp On / Lamp Off)
export const LIGHTING_PRESETS = [
          {
            id: "reading", lampOn: true, label: "Lamp On", cls: "lamp-on",
            exposure: 0.66, keyInt: 0.05, keyColor: 0x5c90dc,
            skyColor: 0x3564b5, groundColor: 0x12060a, hemiInt: 0.09,
            spotInt: 2.95, spotColor: 0xffb252, spotAngle: Math.PI / 3.1, spotPen: 0.85,
            bulbInt: 0.62, coneOp: 0.07,
            moonInt: 4.5, moonColor: 0x8a6d8e, wallL: 3.8, wallR: 3.8,
            winTint: 0xe6bfc8, beamOp: 0.10, fogHex: 0x071124,
            filter: "contrast(1.12) saturate(1.04) brightness(0.95)", fade: 0.0
          },
          {
            id: "night", lampOn: false, label: "Lamp Off", cls: "lamp-off",
            exposure: 0.60, keyInt: 0.04, keyColor: 0x4c7cc8,
            skyColor: 0x2d58a2, groundColor: 0x0e0407, hemiInt: 0.07,
            spotInt: 0.0, spotColor: 0xffb252, spotAngle: Math.PI / 3.1, spotPen: 0.85,
            bulbInt: 0.0, coneOp: 0.0,
            moonInt: 4.3, moonColor: 0x7d6182, wallL: 3.5, wallR: 3.5,
            winTint: 0xdcb4be, beamOp: 0.10, fogHex: 0x060d1c,
            filter: "contrast(1.12) saturate(1.04) brightness(0.92)", fade: 0.0
          }
        ];

export const MODE_EXTRA = {
          reading: { bg: 0x060e1f, tint: 0.40, moteOp: 0.42, moteSize: 0.11 },
          night:   { bg: 0x050b18, tint: 0.48, moteOp: 0.12, moteSize: 0.10 }
        };
