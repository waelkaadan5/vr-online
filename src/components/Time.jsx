import CircleIcon from "./global/CircleIcon";
import BackBtn from "./global/BackBtn";
import FullScreenBtn from "./projects/FullScreenBtn";

import { useContext, useRef } from "react";
import { MenusContext } from "../context/MenusProvider";
import {
  activeScene,
  deactiveCurrentScene,
  sceneRegistry,
} from "./global/SceneManager";

function Icons({ ref, setTime, time, sceneControls }) {
  const rePlay = () => {
    if (sceneControls?.current)
      sceneControls.current.classList.remove("disable-controls");
  };
  const onDay = () => {
    deactiveCurrentScene(time);

    activeScene(
      sceneRegistry.videos.day[`angle${sceneRegistry.currentScene + 1}`]
    );

    sceneRegistry.time = "day";
    setTime("day");
    rePlay();
  };

  const onNight = () => {
    deactiveCurrentScene(time);
    activeScene(
      sceneRegistry.videos.night[`angle${sceneRegistry.currentScene + 1}`]
    );

    sceneRegistry.time = "night";
    setTime("night");

    rePlay();
  };
  return (
    <ul
      ref={ref}
      className="flex items-center lg:py-2.5 mobile-view:py-0.5 py-0.5 justify-evenly lg:min-w-40 mobile-view:min-w-fit mobile-view:px-2 max-lg:px-2 rounded-4xl absolute left-24 top-1/2 opacity-1 transition-[transform_opacity] duration-400 time-list ease-initial pointer-events-none lg:[transform:translateX(3rem)_translateY(-50%)] [transform:translateX(2rem)_translateY(-50%)] mobile-view:gap-2 max-lg:gap-2"
    >
      <li>
        <button onClick={onNight}>
          <CircleIcon className="lg:size-12 mobile-view:size-10 size-10 max-lg:scale-75! mobile-view:scale-75!">
            <svg
              width="22"
              height="22"
              viewBox="0 0 90 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_40000107_1745)">
                <path
                  d="M85.0318 45.3603C73.7507 48.4651 61.6984 46.9635 51.5239 41.1856C41.3495 35.4076 33.8856 25.8261 30.7729 14.5472C29.8341 10.9575 29.3619 7.2618 29.368 3.55141C19.2204 7.4112 10.8578 14.8861 5.88815 24.5389C0.918533 34.1916 -0.30727 45.3408 2.44643 55.8428C8.70627 79.2048 32.9598 93.0185 56.6734 86.6644C76.6478 81.3123 89.7486 63.3469 89.6613 43.8458C88.1364 44.4381 86.5803 44.9465 84.9999 45.3688L85.0318 45.3603Z"
                  fill="url(#paint0_linear_40000107_1745)"
                  stroke="#72B9D5"
                  stroke-width="0.1875"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <linearGradient
                  id="paint0_linear_40000107_1745"
                  x1="-8.823"
                  y1="13.7847"
                  x2="13.7844"
                  y2="98.1565"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#93C5FD" />
                  <stop offset="1" stop-color="#3B82F6" />
                </linearGradient>
                <clipPath id="clip0_40000107_1745">
                  <rect width="89.3333" height="89.3333" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </CircleIcon>
        </button>
      </li>

      <li>
        <button onClick={onDay}>
          <CircleIcon className="lg:size-12 mobile-view:size-10 size-10 max-lg:scale-75! mobile-view:scale-75!">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 134 134"
              fill="none"
            >
              <path
                d="M42.9219 124.997L57.5782 109.922C52.3438 108.875 47.5282 106.781 43.1313 103.85L42.9219 124.997ZM91.0782 9.00293L76.4219 24.0779C81.6563 25.1248 86.4719 27.2186 90.8688 30.1498L91.0782 9.00293ZM9.00317 91.0779L30.15 90.8686C27.2188 86.4717 25.125 81.6561 24.0782 76.4217L9.00317 91.0779ZM124.997 42.9217L103.85 43.1311C106.572 47.5279 108.666 52.3436 109.922 57.5779L124.997 42.9217ZM9.00317 42.9217L24.0782 57.5779C25.125 52.3436 27.2188 47.5279 30.15 43.1311L9.00317 42.9217ZM124.997 91.0779L109.922 76.4217C108.875 81.6561 106.781 86.4717 103.85 90.8686L124.997 91.0779ZM42.9219 9.00293L43.1313 30.1498C47.5282 27.4279 52.3438 25.3342 57.5782 24.0779L42.9219 9.00293ZM91.0782 124.997L90.8688 103.85C86.4719 106.781 81.6563 108.875 76.4219 109.922L91.0782 124.997Z"
                fill="#FFE62E"
              />
              <path
                d="M30.9875 92.125L22.6125 111.597L42.0844 103.222C37.6875 100.081 33.9188 96.3125 30.9875 92.125ZM103.013 41.875L111.388 22.4031L92.125 30.7781C96.3125 33.9187 100.081 37.6875 103.013 41.875ZM23.8687 59.2531L4.1875 67L23.8687 74.7469C23.2406 72.2344 23.0312 69.7219 23.0312 67C23.0312 64.2781 23.2406 61.7656 23.8687 59.2531ZM110.131 74.7469L129.812 67L110.131 59.2531C110.55 61.7656 110.969 64.4875 110.969 67C110.969 69.7219 110.759 72.2344 110.131 74.7469ZM41.875 30.9875L22.4031 22.6125L30.7781 42.0844C33.9187 37.6875 37.6875 33.9188 41.875 30.9875ZM92.125 103.013L111.597 111.388L103.222 91.9156C100.081 96.3125 96.3125 100.081 92.125 103.013ZM74.7469 23.8687L67 4.1875L59.2531 23.8687C61.7656 23.45 64.4875 23.0312 67 23.0312C69.5125 23.0312 72.2344 23.2406 74.7469 23.8687ZM59.2531 110.131L67 129.812L74.7469 110.131C72.2344 110.759 69.7219 110.969 67 110.969C64.2781 110.969 61.7656 110.759 59.2531 110.131Z"
                fill="#FFCE31"
              />
              <path
                d="M67 106.781C88.9706 106.781 106.781 88.9706 106.781 67C106.781 45.0294 88.9706 27.2188 67 27.2188C45.0294 27.2188 27.2188 45.0294 27.2188 67C27.2188 88.9706 45.0294 106.781 67 106.781Z"
                fill="#FECA18"
              />
            </svg>
          </CircleIcon>
        </button>
      </li>
    </ul>
  );
}

export default function Time({ setTime, time, sceneControls }) {
  const ref = useRef(null);

  const { timeBtnRef, setSceneNumber } = useContext(MenusContext);

  const handleClick = () => ref.current.classList.toggle("time-open");
  return (
    <div
      ref={timeBtnRef}
      onClick={handleClick}
      className="absolute z-2 lg:top-10 mobile-view:top-2.5 top-3 lg:left-6 mobile-view:left-[env(safe-area-inset-left)] left-2 flex items-center lg:gap-5 mobile-view:gap-0 pointer-events-auto"
    >
      <BackBtn
        ClassName={"static! left-0! top-0!"}
        isLink={true}
        onClick={() => setSceneNumber(1)}
      />
      <FullScreenBtn />

      <Icons
        sceneControls={sceneControls}
        setTime={setTime}
        ref={ref}
        time={time}
      />
      <CircleIcon className="size-14.5 ">
        <svg
          width="32"
          height="32"
          viewBox="0 0 101 118"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M33.5 0H67V11.1667H33.5V0ZM89.5009 35.6775L97.4292 27.7492C95.0284 24.9017 92.4042 22.2217 89.5567 19.8767L81.6284 27.805C72.7364 20.6482 61.6644 16.7474 50.25 16.75C36.9229 16.75 24.1416 22.0442 14.7179 31.4679C5.29418 40.8916 0 53.6729 0 67C0 94.7492 22.445 117.25 50.25 117.25C59.7099 117.255 68.9789 114.588 76.9893 109.556C84.9998 104.524 91.4259 97.3314 95.5277 88.807C99.6294 80.2826 101.24 70.773 100.174 61.3734C99.1074 51.9738 95.4078 43.0665 89.5009 35.6775ZM55.8333 72.5833H44.6667V39.0833H55.8333V72.5833Z"
            fill="white"
          />
        </svg>
      </CircleIcon>
    </div>
  );
}
