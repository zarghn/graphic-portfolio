import * as THREE from "three";

export const ThreeRuntime = { ...THREE };

export function exposeThreeGlobal() {
  if (!window.THREE) {
    window.THREE = ThreeRuntime;
  }
  return ThreeRuntime;
}
