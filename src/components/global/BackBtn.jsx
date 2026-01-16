import CircleIcon from "./CircleIcon";

import { Link } from "react-router-dom";
import { sceneRegistry } from "./SceneManager";

export default function BackBtn({
  onClick,
  ClassName,
  href = "/",
  isLink = false,
}) {
  return !isLink ? (
    <button
      className={`absolute lg:top-10 lg:left-6 mobile-view:top-3 top-3 mobile-view:left-4 left-4 transition-opacity duration-300 types-back z-10 ${ClassName}`}
      onClick={onClick}
    >
      <CircleIcon className="size-14">
        <svg
          width="32"
          height="32"
          viewBox="0 0 209 178"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M208.333 176.229C182.847 145.118 160.215 127.465 140.438 123.271C120.66 119.076 101.83 118.443 83.9479 121.37V177.083L0 86.1719L83.9479 0V52.9531C117.014 53.2135 145.125 65.0764 168.281 88.5417C191.434 112.007 204.785 141.236 208.333 176.229Z"
            fill="url(#paint0_linear_40000142_186)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_40000142_186"
              x1="0"
              y1="0"
              x2="0"
              y2="177.083"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#93C5FD" />
              <stop offset="1" stop-color="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
      </CircleIcon>
    </button>
  ) : (
    <Link
      onClick={() => {
        sceneRegistry.currentScene = 0;
        onClick?.();
      }}
      to={href}
      className={`absolute lg:top-10 lg:left-6 mobile-view:top-3 mobile-view:left-4 top-3 left-4 transition-opacity duration-300 types-back z-10 ${ClassName}`}
    >
      <CircleIcon className="size-14">
        <svg
          width="32"
          height="32"
          viewBox="0 0 209 178"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M208.333 176.229C182.847 145.118 160.215 127.465 140.438 123.271C120.66 119.076 101.83 118.443 83.9479 121.37V177.083L0 86.1719L83.9479 0V52.9531C117.014 53.2135 145.125 65.0764 168.281 88.5417C191.434 112.007 204.785 141.236 208.333 176.229Z"
            fill="url(#paint0_linear_40000142_186)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_40000142_186"
              x1="0"
              y1="0"
              x2="0"
              y2="177.083"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#93C5FD" />
              <stop offset="1" stop-color="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
      </CircleIcon>
    </Link>
  );
}
