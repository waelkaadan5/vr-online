import CircleIcon from "../global/CircleIcon";

import { useContext, useEffect } from "react";
import { MenusContext } from "../../context/MenusProvider";
import {
  activeScene,
  deactiveScene,
  sceneRegistry,
} from "../global/SceneManager";

export default function ViewBtn() {
  const { SideMenuBtnRef, setSceneNumber, sceneNumber } =
    useContext(MenusContext);

  const handleCurrentScene = () => {
    if (sceneNumber == 1) {
      deactiveScene(sceneRegistry.master_plan);
      activeScene(sceneRegistry.zones);
      sceneRegistry.highlights.durar.classList.remove("invisible");
      setSceneNumber(2);
    } else {
      deactiveScene(sceneRegistry.zones);
      activeScene(sceneRegistry.master_plan);
      sceneRegistry.highlights.durar.classList.add("invisible");
      setSceneNumber(1);
    }
  };

  useEffect(() => {
    handleCurrentScene();
  }, []);

  const handleClick = () => {
    SideMenuBtnRef.current.classList.remove("menu-open");
    handleCurrentScene();
  };
  return (
    <li className="absolute lg:translate-x-24 lg:-translate-y-32 mobile-view:translate-x-20 mobile-view:-translate-y-20 translate-x-20 -translate-y-20">
      <button id="eye-icon" onClick={handleClick} title="Show Zones">
        <CircleIcon className="size-14">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="64"
            height="20"
            viewBox="0 0 134 76"
            fill="none"
          >
            <path
              d="M67 0C23.0413 0 0 32.3744 0 37.52C0 42.6522 23.0413 75.04 67 75.04C110.952 75.04 134 42.6522 134 37.52C134 32.3744 110.952 0 67 0ZM67 66.3769C50.5515 66.3769 37.2185 53.4593 37.2185 37.52C37.2185 21.5807 50.5515 8.6497 67 8.6497C83.4485 8.6497 96.7748 21.5807 96.7748 37.52C96.7748 53.4593 83.4485 66.3769 67 66.3769ZM67 37.52C64.2731 34.5251 71.4421 23.0882 67 23.0882C58.7724 23.0882 52.1059 29.5537 52.1059 37.52C52.1059 45.4863 58.7724 51.9518 67 51.9518C75.2276 51.9518 81.8941 45.4863 81.8941 37.52C81.8941 33.8551 69.3182 40.0593 67 37.52Z"
              fill="white"
            />
          </svg>
        </CircleIcon>
      </button>
    </li>
  );
}
