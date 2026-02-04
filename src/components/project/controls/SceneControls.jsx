import useControlsStore from "../../../stores/useControlsStore";

import { useEffect, useRef } from "react";
import { useShallow } from "zustand/shallow";
import {
  activeScene,
  deactiveScene,
  sceneRegistry,
} from "../../global/SceneManager";

const getAngles = (time) => {
  const { angle1, angle2, angle3, angle4 } = sceneRegistry?.videos?.[time];

  const angles = [angle1, angle2, angle3, angle4];
  return angles;
};

const getTurns = (time) => {
  const { turn1, turn2, turn3, turn4 } = sceneRegistry?.videos?.[time];

  const turns = [turn1, turn2, turn3, turn4];
  return turns;
};

const getReverses = (time) => {
  const { reverse1, reverse2, reverse3, reverse4 } =
    sceneRegistry?.videos?.[time];

  const reverses = [reverse1, reverse2, reverse3, reverse4];
  return reverses;
};

export default function SceneControls({ ref }) {
  const angles = useRef(null);
  const turns = useRef(null);
  const reverses = useRef(null);
  const nightContainer = useRef(null);
  const dayContainer = useRef(null);

  const { time, currentScene, changeScene } = useControlsStore(
    useShallow((state) => ({
      time: state.time,
      currentScene: state.currentScene,
      changeScene: state.changeScene,
    })),
  );

  useEffect(() => {
    if (!dayContainer.current)
      dayContainer.current = sceneRegistry.videos.day.container;

    if (!nightContainer.current)
      nightContainer.current = sceneRegistry.videos.night.container;

    angles.current = getAngles(time);
    turns.current = getTurns(time);
    reverses.current = getReverses(time);

    if (time == "day") {
      dayContainer.current.classList.remove("hidden");
      nightContainer.current.classList.add("hidden");
    } else {
      dayContainer.current.classList.add("hidden");
      nightContainer.current.classList.remove("hidden");
    }

    if (sceneRegistry.currentScene > 0) {
      changeScene(sceneRegistry.currentScene);
    }
  }, [time]);

  const isFirstAngle = currentScene == 0;
  const isFinalAngle = currentScene == 3;

  const nextScene = async () => {
    if (isFinalAngle) return;
    ref.current.classList.add("disable-controls");

    await activeScene(turns.current[currentScene + 1]);
    deactiveScene(angles.current[currentScene]);

    changeScene(currentScene + 1);
    sceneRegistry.currentScene += 1;
  };

  const previousScene = async () => {
    if (isFirstAngle) return;

    ref.current.classList.add("disable-controls");

    await activeScene(reverses.current[currentScene]);
    deactiveScene(angles.current[currentScene]);

    changeScene(currentScene - 1);
    sceneRegistry.currentScene -= 1;
  };

  return (
    <div
      ref={ref}
      className="fixed flex left-1/2 -translate-x-1/2 lg:min-w-46 lg:gap-x-4 mobile-view:gap-2.5 gap-2.5 justify-evenly 2xl:bottom-12 xl:bottom-10 lg:bottom-8 mobile-view:bottom-3 bottom-3 text-white lg:text-2xl mobile-view:text-xl text-xl lg:p-3 mobile-view:p-1.5 p-1.5 transition-all duration-500 lg:min-h-12 mobile-view:min-h-10 min-h-10 pointer-events-auto"
    >
      <button
        onClick={nextScene}
        disabled={isFinalAngle}
        className="bg-dark-blue lg:px-4 mobile-view:px-3 px-3 lg:py-3 mobile-view:py-1 rounded-md disabled:bg-slate-400 disabled:cursor-not-allowed transition-transform hover:scale-105 hover:-translate-y-0.5 duration-200 ease-in-out active:scale-105 active:-translate-y-0.5 cursor-pointer order-1"
      >
        <svg
          className="lg:size-4.5 mobile-view:size-3 size-3 rotate-180"
          width="8"
          height="14"
          viewBox="0 0 8 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 13L7 7L1 1"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        onClick={previousScene}
        disabled={isFirstAngle}
        className="bg-dark-blue lg:px-4 mobile-view:px-3 px-3 lg:py-3 mobile-view:py-1 py-0.5 rounded-md disabled:bg-slate-400 disabled:cursor-not-allowed transition-transform hover:scale-105 hover:-translate-y-0.5 duration-200 ease-in-out active:scale-105 active:-translate-y-0.5 cursor-pointer order-3"
      >
        <svg
          className="lg:size-4.5 mobile-view:size-3 size-3"
          width="8"
          height="14"
          viewBox="0 0 8 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 13L7 7L1 1"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
