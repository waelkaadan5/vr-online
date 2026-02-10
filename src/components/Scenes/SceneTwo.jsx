import HighlightSVG from "../global/ImageHighlight";

import { sceneRegistry } from "../global/SceneManager";
import { Link } from "react-router-dom";

export default function SceneTwo() {
  return (
    <>
      <img
        ref={(el) => {
          if (el) sceneRegistry["zones"] = el;
        }}
        src="/imgs/Project.webp"
        alt="master plan"
        draggable={false}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 w-screen h-screen h-svh fullscreen hidden object-cover"
      ></img>

      <svg
        ref={(el) => {
          if (el) sceneRegistry["highlights"].durar = el;
        }}
        className="absolute inset-0 w-screen h-screen h-svh fullscreen z-10 group invisible"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1920 1080"
      >
        <Link to="/durar" id="highlight">
          <path
            d="m999.95,584.04l-1.14,12.5-7.62,4.17v4.55l94.84,30.3,199.19-76.9,10.28-4.92-8.38-19.7-74.65-25.38-21.71,7.2-1.14,4.92-164.92,52.28-22.09,7.58-2.67,3.41Z"
            fillOpacity="0.5"
            className="transition-colors fill-slate-400 duration-200"
          />

          <g
            id="highlight-group"
            className="origin-[1150px_550px] scale-150 lg:scale-100 cursor-pointer"
          >
            <HighlightSVG />
          </g>
        </Link>
      </svg>
    </>
  );
}
