import VideoLoader from "./video/VideoLoader";
import Controls from "./controls/Controls";
import Video from "./video/Video";

import { sceneRegistry } from "../global/SceneManager";
import { useContext, useRef } from "react";
import { MenusContext } from "../../context/MenusProvider";

export default function Project({ projectName, children }) {
  const loaderRef = useRef(null);

  const { sceneControlsRef } = useContext(MenusContext);

  const onLoaded = () => {
    loaderRef.current.classList.add("hidden");
  };
  return (
    <main className="relative w-screen min-h-screen min-h-svh fullscreen">
      <figure
        ref={(el) => {
          if (el) sceneRegistry.videos.day.container = el;
        }}
        className={`absolute inset-0 w-full h-screen h-svh fullscreen`}
      >
        {Array.from({ length: 4 }, (_v, i) => (
          <Video
            key={`day-${i}`}
            sceneControlsRef={sceneControlsRef}
            onLoaded={onLoaded}
            time="day"
            number={i + 1}
            projectName={projectName}
            autoPlay={i == sceneRegistry.currentScene}
          />
        ))}
      </figure>

      <figure
        ref={(el) => {
          if (el) sceneRegistry.videos.night.container = el;
        }}
        className={`absolute top-0 left-0 w-full h-full hidden fullscreen`}
      >
        {Array.from({ length: 4 }, (_v, i) => (
          <Video
            key={`night-${i}`}
            sceneControlsRef={sceneControlsRef}
            time="night"
            number={i + 1}
            projectName={projectName}
          />
        ))}
      </figure>

      <Controls />

      {children}

      <VideoLoader ref={loaderRef} />
    </main>
  );
}
