export const sceneRegistry = {
  currentScene: 0,
  loadedScenes: [],
  videos: { day: {}, night: {} },
  svgs: {},
  time: "day",
  highlights: {},
  lastActiveScene: null,
};

const setVh = () => {
  document.documentElement.style.setProperty(
    "--vh",
    `${window.innerHeight * 0.01}px`,
  );
};

export async function goFullScreen() {
  const elem = document.getElementById("root") || document.documentElement;

  try {
    if (elem.requestFullscreen) {
      await elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      await elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      await elem.msRequestFullscreen();
    } else {
      console.warn("الـ Fullscreen API غير مدعومة على هذا المتصفح.");
    }
  } catch (err) {
    console.error(`حدث خطأ أثناء محاولة تفعيل ملء الشاشة: ${err.message}`);
  }

  setVh();
}

export async function exitFullScreen() {
  if (document.exitFullscreen) {
    await document.exitFullscreen();
    await document?.getElementById("root")?.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    await document.webkitExitFullscreen();
    await document?.getElementById("root")?.webkitExitFullscreen();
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

export const activeScene = async (scene) => {
  if (!scene) return;

  scene.classList.remove("hidden");

  if (!(scene instanceof HTMLVideoElement)) {
    return await new Promise((resolve) => setTimeout(resolve, 100));
  }

  scene?.play();

  await new Promise((resolve) => setTimeout(resolve, 100));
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
    (scene) => !scene.classList.contains("hidden"),
  );

  sceneRegistry.lastActiveScene = activeScene;

  if (activeScene) return deactiveScene(activeScene);
};

export const activeCurrentScene = () => {
  if (sceneRegistry.lastActiveScene)
    return activeScene(sceneRegistry.lastActiveScene);
};
