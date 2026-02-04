import useMapStore from "../../stores/useMapStore";
import CircleIcon from "../global/CircleIcon";

import { useContext } from "react";
import { MenusContext } from "../../context/MenusProvider";

export default function MapBtn() {
  const openMap = useMapStore((state) => state.openMap);

  const { sideMenuRef } = useContext(MenusContext);

  const handleClick = () => {
    sideMenuRef.current.classList.add("hide-opacity");
    openMap();
  };

  return (
    <li className="absolute lg:translate-x-32 lg:translate-y-12 mobile-view:traslate-x-30 mobile-view:translate-y-8 translate-x-30 translate-y-8">
      <button id="map-icon" onClick={handleClick} title="Surrounding">
        <CircleIcon className="size-14">
          <svg
            width="32"
            height="32"
            viewBox="0 0 114 134"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M84.2686 93.7998L79.1042 103.511L104.39 99.3769C99.2873 96.8175 92.3796 94.9884 84.2686 93.7998ZM19.1312 95.917C7.41958 99.0057 0 104.067 0 111.584C0.00482237 113.203 0.358583 114.801 1.03716 116.27L41.6191 109.637L19.1312 95.917ZM112.949 107.2L56.4676 116.406L71.363 133.351C95.8234 131.16 113.9 123.347 113.9 111.584C113.9 110.016 113.562 108.559 112.949 107.2ZM46.9241 117.995L8.76092 124.233C18.8484 130.481 36.653 134 56.95 134C58.1801 134 59.3821 133.965 60.5935 133.94L46.9241 117.995Z"
              fill="white"
            />
            <path
              d="M56.9527 0C35.1107 0 17.1895 17.8662 17.1895 39.6586C17.1895 48.0363 19.8521 55.8405 24.3478 62.2577L50.1214 106.813L50.2312 106.956C51.2483 108.284 52.2412 109.332 53.407 110.102C54.5728 110.874 56.02 111.335 57.4404 111.193C60.2786 110.909 62.0165 108.904 63.6661 106.669L63.7545 106.554L92.2081 58.1252L92.2242 58.0944C92.8915 56.8884 93.3846 55.6609 93.8027 54.4656C95.7202 49.7644 96.7077 44.7359 96.7105 39.6586C96.7105 17.8662 78.7947 0 56.9527 0ZM56.9527 22.8403C66.4278 22.8403 73.8233 30.2224 73.8233 39.6573C73.8233 49.0949 66.4278 56.4743 56.9527 56.4743C47.4762 56.4743 40.0767 49.0936 40.0767 39.6573C40.0767 30.2237 47.4775 22.8403 56.9527 22.8403Z"
              fill="white"
            />
          </svg>
        </CircleIcon>
      </button>
    </li>
  );
}
