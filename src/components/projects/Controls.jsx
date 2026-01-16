import Time from "../Time";
import Types from "../type/Types";

import { useContext, useEffect, useRef, useState } from "react";
import {
  activeScene,
  deactiveScene,
  sceneRegistry,
} from "../global/SceneManager";
import { MenusContext } from "../../context/MenusProvider";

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

function ToggleBtns({ time, controlsRef, currentAngle, setCurrentAngle }) {
  const angles = useRef(null);
  const turns = useRef(null);
  const reverses = useRef(null);
  const nightContainer = useRef(null);
  const dayContainer = useRef(null);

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
      setCurrentAngle(sceneRegistry.currentScene);
    }
  }, [time]);

  const isFirstAngle = currentAngle == 0;
  const isFinalAngle = currentAngle == 3;

  const nextScene = async () => {
    if (isFinalAngle) return;
    controlsRef.current.classList.add("disable-controls");

    await activeScene(turns.current[currentAngle + 1]);
    deactiveScene(angles.current[currentAngle]);

    setCurrentAngle((cs) => cs + 1);
    sceneRegistry.currentScene += 1;
  };

  const previousScene = async () => {
    if (isFirstAngle) return;

    controlsRef.current.classList.add("disable-controls");

    await activeScene(reverses.current[currentAngle]);
    deactiveScene(angles.current[currentAngle]);

    setCurrentAngle((cs) => cs - 1);
    sceneRegistry.currentScene -= 1;
  };

  return (
    <>
      <button
        onClick={nextScene}
        disabled={isFinalAngle}
        className="bg-dark-blue lg:px-5 mobile-view:px-3 px-3 lg:py-2 mobile-view:py-0  rounded-md disabled:bg-slate-400 disabled:cursor-not-allowed transition-transform hover:scale-105 hover:-translate-y-0.5 duration-200 ease-in-out active:scale-105 active:-translate-y-0.5 cursor-pointer order-1"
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
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <button
        onClick={previousScene}
        disabled={isFirstAngle}
        className="bg-dark-blue lg:px-5 mobile-view:px-3 px-3 lg:py-2 mobile-view:py-0 py-0.5 rounded-md disabled:bg-slate-400 disabled:cursor-not-allowed transition-transform hover:scale-105 hover:-translate-y-0.5 duration-200 ease-in-out active:scale-105 active:-translate-y-0.5 cursor-pointer order-3"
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
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </>
  );
}

function FilterBtn({ setIsOpen, currentScene }) {
  const { typesMenuRef, sceneControls } = useContext(MenusContext);

  const handleClick = () => {
    typesMenuRef.current.classList.remove("types-hide");

    const currentSvg = sceneRegistry.svgs[`svg-${currentScene + 1}`];

    if (currentSvg) {
      currentSvg.classList.remove("hidden");
    }

    setIsOpen(true);
    if (sceneControls) sceneControls.current.classList.add("hide-controls");
  };

  return (
    <button
      onClick={handleClick}
      className="bg-dark-blue lg:px-5 mobile-view:px-3 px-3 lg:py-2 mobile-view:py-0 py-0.5 rounded-md disabled:bg-slate-400 disabled:cursor-not-allowed transition-transform hover:scale-105 hover:-translate-y-0.5 duration-200 ease-in-out active:scale-105 active:-translate-y-0.5 cursor-pointer order-2"
    >
      <svg
        className="max-lg:size-3.5 mobile-view:size-3.5"
        width="24"
        height="24"
        viewBox="0 0 101 134"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M68.6192 92.1061H99.0483C99.3848 92.0869 99.7051 91.9554 99.9582 91.7328C100.211 91.5101 100.382 91.2091 100.444 90.8778V50.2311C100.444 47.2695 99.2677 44.4292 97.1735 42.3351C95.0794 40.2409 92.2391 39.0645 89.2775 39.0645H63.0358C62.6656 39.0645 62.3106 39.2115 62.0488 39.4733C61.7871 39.7351 61.64 40.0901 61.64 40.4603V41.8561C61.64 45.5581 60.1694 49.1085 57.5517 51.7262C54.934 54.3438 51.3836 55.8145 47.6817 55.8145C43.9797 55.8145 40.4293 54.3438 37.8116 51.7262C35.1939 49.1085 33.7233 45.5581 33.7233 41.8561V40.4603C33.7233 40.0901 33.5763 39.7351 33.3145 39.4733C33.0527 39.2115 32.6977 39.0645 32.3275 39.0645H11.1667C8.20508 39.0645 5.3648 40.2409 3.27064 42.3351C1.17648 44.4292 0 47.2695 0 50.2311V122.814C0 125.776 1.17648 128.616 3.27064 130.71C5.3648 132.805 8.20508 133.981 11.1667 133.981H57.5642C57.9147 133.953 58.2417 133.794 58.4797 133.535C58.7178 133.276 58.8495 132.937 58.8483 132.585V101.877C58.8483 99.2856 59.8778 96.8003 61.7101 94.9679C63.5425 93.1355 66.0278 92.1061 68.6192 92.1061ZM40.7025 106.064H23.9525C22.8419 106.064 21.7768 105.623 20.9915 104.838C20.2062 104.053 19.765 102.988 19.765 101.877C19.765 100.766 20.2062 99.7012 20.9915 98.9159C21.7768 98.1306 22.8419 97.6894 23.9525 97.6894H40.7025C41.8131 97.6894 42.8782 98.1306 43.6635 98.9159C44.4488 99.7012 44.89 100.766 44.89 101.877C44.89 102.988 44.4488 104.053 43.6635 104.838C42.8782 105.623 41.8131 106.064 40.7025 106.064ZM23.9525 80.9394C22.8419 80.9394 21.7768 80.4983 20.9915 79.713C20.2062 78.9277 19.765 77.8625 19.765 76.7519C19.765 75.6414 20.2062 74.5763 20.9915 73.7909C21.7768 73.0056 22.8419 72.5645 23.9525 72.5645H76.9942C78.1048 72.5645 79.1699 73.0056 79.9552 73.7909C80.7405 74.5763 81.1817 75.6414 81.1817 76.7519C81.1817 77.8625 80.7405 78.9277 79.9552 79.713C79.1699 80.4983 78.1048 80.9394 76.9942 80.9394H23.9525Z"
          fill="white"
        />
        <path
          d="M94.4141 102.882C94.6109 102.679 94.7467 102.425 94.806 102.149C94.8652 101.872 94.8455 101.585 94.7491 101.319C94.6402 101.069 94.4605 100.857 94.2323 100.708C94.0041 100.559 93.7374 100.48 93.465 100.481H68.6191C68.2489 100.481 67.8939 100.628 67.6321 100.89C67.3704 101.152 67.2233 101.507 67.2233 101.877V126.779C67.2224 127.051 67.3011 127.318 67.45 127.546C67.5988 127.774 67.8111 127.954 68.0608 128.063C68.3119 128.169 68.5884 128.199 68.8563 128.149C69.1242 128.099 69.3717 127.972 69.5683 127.784L94.4141 102.882ZM41.205 32.1972C41.4609 32.3036 41.6811 32.4811 41.8394 32.7086C41.9977 32.9362 42.0876 33.2043 42.0983 33.4813V41.8563C42.0983 43.3371 42.6865 44.7573 43.7336 45.8044C44.7807 46.8514 46.2008 47.4397 47.6816 47.4397C49.1624 47.4397 50.5826 46.8514 51.6296 45.8044C52.6767 44.7573 53.265 43.3371 53.265 41.8563V33.4813C53.264 33.2089 53.3428 32.9422 53.4916 32.714C53.6404 32.4858 53.8528 32.3061 54.1025 32.1972C57.1597 30.9283 59.7724 28.7821 61.6107 26.0295C63.4491 23.2769 64.4307 20.0414 64.4316 16.7313C64.4283 13.702 63.6034 10.7302 62.0449 8.13253C60.4863 5.53483 58.2525 3.40843 55.5811 1.97975C52.9098 0.551059 49.9011 -0.126425 46.8752 0.0194288C43.8493 0.165283 40.9197 1.12901 38.3982 2.80801C35.8766 4.487 33.8577 6.8184 32.5562 9.55396C31.2547 12.2895 30.7195 15.3268 31.0075 18.3425C31.2955 21.3581 32.396 24.2392 34.1917 26.679C35.9874 29.1187 38.4112 31.0258 41.205 32.1972Z"
          fill="white"
        />
      </svg>
    </button>
  );
}

export default function Controls() {
  const { sceneControls, projectControls } = useContext(MenusContext);
  const [time, setTime] = useState("day");
  const [currentAngle, setCurrentAngle] = useState(0);
  const [openFilter, setOpenFilter] = useState(false);

  return (
    <div
      ref={projectControls}
      className="absolute top-0 left-0 w-full h-full z-50 pointer-events-none"
    >
      <div
        ref={sceneControls}
        className="fixed flex left-1/2 -translate-x-1/2 lg:min-w-46 mobile-view:min-w-fit lg:gap-x-4 mobile-view:gap-2.5 gap-2.5 justify-evenly 2xl:bottom-12 xl:bottom-10 lg:bottom-8 mobile-view:bottom-3 bottom-3 border lg:rounded-2xl mobile-view:rounded-xl text-white lg:text-2xl mobile-view:text-xl text-xl bg-dark-mode3 border-dark-blue lg:p-3 mobile-view:p-1.5 p-1.5 rounded-xl transition-all duration-500 lg:min-h-12 mobile-view:min-h-10 min-h-10 pointer-events-auto"
      >
        <FilterBtn setIsOpen={setOpenFilter} currentScene={currentAngle} />
        <ToggleBtns
          currentAngle={currentAngle}
          setCurrentAngle={setCurrentAngle}
          time={time}
          controlsRef={sceneControls}
        />
      </div>

      <Types
        openFilter={openFilter}
        currentScene={currentAngle}
        setOpenFilter={setOpenFilter}
      />

      <Time setTime={setTime} time={time} sceneControls={sceneControls} />
    </div>
  );
}
