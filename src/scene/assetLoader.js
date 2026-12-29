import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { ASSET_LOADER_CONFIG } from "../data/studioConfig.js";

export function createAssetLoader(onProgress) {
  const manager = new THREE.LoadingManager();
  const textureCache = new Map();
  let gltfLoader = null;
  let dracoLoader = null;
  let ktx2Loader = null;

  manager.onProgress = (_url, loaded, total) => {
    if (total > 0 && typeof onProgress === "function") {
      onProgress(Math.min(95, Math.round((loaded / total) * 100)), "Loading 3D assets...");
    }
  };

  function getGltfLoader(renderer) {
    if (gltfLoader) return gltfLoader;
    gltfLoader = new GLTFLoader(manager);

    dracoLoader = new DRACOLoader(manager);
    dracoLoader.setDecoderPath(ASSET_LOADER_CONFIG.dracoDecoderPath);
    gltfLoader.setDRACOLoader(dracoLoader);

    if (MeshoptDecoder) {
      gltfLoader.setMeshoptDecoder(MeshoptDecoder);
    }

    if (renderer) {
      ktx2Loader = new KTX2Loader(manager);
      ktx2Loader.setTranscoderPath(ASSET_LOADER_CONFIG.basisTranscoderPath);
      ktx2Loader.detectSupport(renderer);
      gltfLoader.setKTX2Loader(ktx2Loader);
    }
    return gltfLoader;
  }

  function loadModel(url, renderer) {
    return new Promise((resolve, reject) => {
      getGltfLoader(renderer).load(url, resolve, undefined, reject);
    });
  }

  function loadTexture(url, renderer) {
    if (textureCache.has(url)) return Promise.resolve(textureCache.get(url));
    if (url.endsWith(".ktx2")) {
      getGltfLoader(renderer);
      return new Promise((resolve, reject) => {
        ktx2Loader.load(
          url,
          (tex) => {
            textureCache.set(url, tex);
            resolve(tex);
          },
          undefined,
          reject
        );
      });
    }
    const texLoader = new THREE.TextureLoader(manager);
    return new Promise((resolve, reject) => {
      texLoader.load(
        url,
        (tex) => {
          textureCache.set(url, tex);
          resolve(tex);
        },
        undefined,
        reject
      );
    });
  }

  function dispose() {
    for (const tex of textureCache.values()) {
      tex?.dispose?.();
    }
    textureCache.clear();
    dracoLoader?.dispose?.();
    ktx2Loader?.dispose?.();
  }

  return { manager, loadModel, loadTexture, dispose };
}
