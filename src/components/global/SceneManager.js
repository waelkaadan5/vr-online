export const sceneRegistry = {
  currentScene: 0,
  loadedScenes: [],
  videos: { day: {}, night: {} },
  svgs: {},
  time: "day",
  lastActiveScene: null,
};

const setVh = () => {
  document.documentElement.style.setProperty(
    "--vh",
    `${window.innerHeight * 0.01}px`
  );
};

export async function goFullScreen() {
  const elem = document.documentElement;

  if (elem.requestFullscreen) {
    await elem.requestFullscreen();
  } else if (elem.webkitRequestFullscreen) {
    await elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) {
    await elem.msRequestFullscreen();
  } else {
    console.warn("Fullscreen API not supported.");
  }

  setVh();
}

export async function exitFullScreen() {
  if (document.exitFullscreen) {
    await document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    await document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) {
    await document.msExitFullscreen();
  }

  setVh();
}

export const deactiveScene = (scene) => {
  if (!scene) return;
  scene.classList.add("hidden");

  if (!(scene instanceof HTMLVideoElement)) {
    return false;
  }

  scene.currentTime = 0;

  return scene?.pause();
};

export const deactiveScene2 = (scene, svg, isImage) => {
  scene.classList.add("invisible");
  if (!isImage) {
    scene.pause();
    scene.currentTime = 0;
  }

  if (svg) {
    svg.classList.add("invisible");
  }
};

export const activeScene3 = (scene, svg, isImage) => {
  scene.classList.remove("invisible");
};

export const activeScene = async (scene) => {
  if (!scene) return;

  scene.classList.remove("hidden");

  if (!(scene instanceof HTMLVideoElement)) {
    return await new Promise((resolve) => setTimeout(resolve, 100));
  }

  scene?.play();

  await new Promise((resolve) => setTimeout(resolve, 100));
};

export const activeScene2 = (sceneName, svg) => {
  const scene = sceneRegistry[sceneName];

  if (!scene) return;

  scene.pause();
  scene.currentTime = 0;

  scene.classList.add("opacity-0");

  if (svg) {
    svg.classList.add("invisible");
  }
};

export const deactiveSceneByName = (sceneName, svg) => {
  const scene = sceneRegistry[sceneName];

  if (!scene) return;

  scene.classList.add("hidden");
  scene.pause();
  scene.currentTime = 0;

  if (svg) {
    svg.classList.add("invisible");
  }
};

export const deactiveCurrentScene = () => {
  const scenes = sceneRegistry.videos[sceneRegistry.time];

  const activeScene = Object.values(scenes).find(
    (scene) => !scene.classList.contains("hidden")
  );

  sceneRegistry.lastActiveScene = activeScene;

  if (activeScene) return deactiveScene(activeScene);
};

export const activeCurrentScene = () => {
  if (sceneRegistry.lastActiveScene)
    return activeScene(sceneRegistry.lastActiveScene);
};
