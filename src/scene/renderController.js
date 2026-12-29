function disposeMaterial(mat) {
  if (!mat) return;
  const texProps = [
    "map",
    "bumpMap",
    "normalMap",
    "roughnessMap",
    "metalnessMap",
    "emissiveMap",
    "alphaMap",
    "aoMap",
    "envMap",
    "lightMap",
  ];
  for (const key of texProps) {
    if (mat[key] && typeof mat[key].dispose === "function") {
      mat[key].dispose();
    }
  }
  if (typeof mat.dispose === "function") mat.dispose();
}

export function disposeSceneResources(scene, renderer) {
  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry && typeof obj.geometry.dispose === "function") {
        obj.geometry.dispose();
      }
      if (Array.isArray(obj.material)) {
        obj.material.forEach(disposeMaterial);
      } else if (obj.material) {
        disposeMaterial(obj.material);
      }
    });
  }
  if (renderer) {
    renderer.renderLists?.dispose?.();
    renderer.dispose?.();
  }
}

export function createRenderController() {
  let sceneRef = null;
  let rendererRef = null;
  let cameraRef = null;
  let loopControls = null;

  function hasBlockingOverlay() {
    if (document.hidden) return true;
    const dlgs = ["contact-dialog", "hb-concierge", "hb-lightbox"];
    for (const id of dlgs) {
      const el = document.getElementById(id);
      if (el && el.open) return true;
    }
    const artHost = document.querySelector("[data-artshow-host]");
    if (artHost && getComputedStyle(artHost).display !== "none") return true;
    const ux = document.getElementById("ux");
    if (ux && ux.classList.contains("open")) return true;
    const ex = document.getElementById("exhibition-window");
    if (ex && ex.classList.contains("open")) return true;
    return false;
  }

  function syncState() {
    if (!loopControls) return;
    if (hasBlockingOverlay()) {
      loopControls.pause();
    } else {
      loopControls.resume();
    }
  }

  document.addEventListener("visibilitychange", syncState);
  window.addEventListener("studio:overlay-change", syncState);
  window.addEventListener("pagehide", () => {
    loopControls?.pause();
    disposeSceneResources(sceneRef, rendererRef);
  });

  return {
    registerScene({ scene, renderer, camera }) {
      sceneRef = scene;
      rendererRef = renderer;
      cameraRef = camera;
    },
    bindLoop(controls) {
      loopControls = controls;
      syncState();
    },
    syncState,
    getHandles: () => ({ scene: sceneRef, renderer: rendererRef, camera: cameraRef }),
    dispose() {
      loopControls?.pause();
      disposeSceneResources(sceneRef, rendererRef);
    },
  };
}
