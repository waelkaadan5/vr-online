import CircleIcon from "../global/CircleIcon";

import { exitFullScreen, goFullScreen } from "../global/SceneManager";
import { useContext, useState } from "react";
import { MenusContext } from "../../context/MenusProvider";

export default function FullScreenBtn() {
  const [isFull, setIsFull] = useState(document.fullscreenElement != null);
  const { SideMenuBtnRef } = useContext(MenusContext);

  const handleClick = (e) => {
    e.stopPropagation();
    SideMenuBtnRef.current.classList.toggle("menu-open");
    if (isFull) exitFullScreen();
    else goFullScreen();

    setIsFull((f) => !f);
  };

  return (
    <li className="absolute lg:translate-x-24 lg:translate-y-32 mobile-view:translate-x-20 mobile-view:translate-y-20 translate-x-20 translate-y-20">
      <button onClick={handleClick}>
        {isFull ? (
          <CircleIcon className="size-14.5">
            <svg
              width="24"
              height="24"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14.2 1H5.8C4.11984 1 3.27976 1 2.63803 1.32698C2.07354 1.6146 1.6146 2.07354 1.32698 2.63803C1 3.27976 1 4.11984 1 5.8V14.2C1 15.8802 1 16.7202 1.32698 17.362C1.6146 17.9265 2.07354 18.3854 2.63803 18.673C3.27976 19 4.11984 19 5.8 19H14.2C15.8802 19 16.7202 19 17.362 18.673C17.9265 18.3854 18.3854 17.9265 18.673 17.362C19 16.7202 19 15.8802 19 14.2V5.8M14.2 1C15.8802 1 16.7202 1 17.362 1.32698C17.9265 1.6146 18.3854 2.07354 18.673 2.63803C19 3.27976 19 4.11984 19 5.8M14.2 1H13.2C12.0799 1 11.5198 1 11.092 1.21799C10.7157 1.40973 10.4097 1.71569 10.218 2.09202C10 2.51984 10 3.07989 10 4.2V6.8C10 7.9201 10 8.48016 10.218 8.90798C10.4097 9.28431 10.7157 9.59027 11.092 9.78201C11.5198 10 12.0799 10 13.2 10H15.8C16.9201 10 17.4802 10 17.908 9.78201C18.2843 9.59027 18.5903 9.28431 18.782 8.90798C19 8.48016 19 7.92011 19 6.8V5.8M10.5 9.5L5 15M5 15H10M5 15L5 10"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </CircleIcon>
        ) : (
          <CircleIcon className="size-14.5 ">
            <svg
              width="24"
              height="24"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 19H14.2C15.8802 19 16.7202 19 17.362 18.673C17.9265 18.3854 18.3854 17.9265 18.673 17.362C19 16.7202 19 15.8802 19 14.2V5.8C19 4.11984 19 3.27976 18.673 2.63803C18.3854 2.07354 17.9265 1.6146 17.362 1.32698C16.7202 1 15.8802 1 14.2 1H5.8C4.11984 1 3.27976 1 2.63803 1.32698C2.07354 1.6146 1.6146 2.07354 1.32698 2.63803C1 3.27976 1 4.11984 1 5.8V6M9.5 10.5L15 5M15 5H10M15 5V10M4.2 19H6.8C7.9201 19 8.48016 19 8.90798 18.782C9.28431 18.5903 9.59027 18.2843 9.78201 17.908C10 17.4802 10 16.9201 10 15.8V13.2C10 12.0799 10 11.5198 9.78201 11.092C9.59027 10.7157 9.28431 10.4097 8.90798 10.218C8.48016 10 7.92011 10 6.8 10H4.2C3.0799 10 2.51984 10 2.09202 10.218C1.71569 10.4097 1.40973 10.7157 1.21799 11.092C1 11.5198 1 12.0799 1 13.2V15.8C1 16.9201 1 17.4802 1.21799 17.908C1.40973 18.2843 1.71569 18.5903 2.09202 18.782C2.51984 19 3.07989 19 4.2 19Z"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </CircleIcon>
        )}
      </button>
    </li>
  );
}
