import CircleIcon from "../global/CircleIcon";

import { useContext } from "react";
import { MenusContext } from "../../context/MenusProvider";

export default function CloseBtn() {
  const { SideMenuBtnRef } = useContext(MenusContext);

  const handleClick = () => {
    SideMenuBtnRef.current.classList.toggle("menu-open");
  };

  return (
    <li className="absolute lg:translate-x-24 lg:translate-y-32 mobile-view:translate-x-20 mobile-view:translate-y-20 translate-x-20 translate-y-20">
      <button onClick={handleClick}>
        <CircleIcon className="size-14">
          <svg
            width="20"
            height="20"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 1L1 11M1 1L11 11"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </CircleIcon>
      </button>
    </li>
  );
}
