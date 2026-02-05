import useControlsStore from "../../stores/useControlsStore";

import { useContext, useState } from "react";
import { useShallow } from "zustand/shallow";
import { sceneRegistry } from "../global/SceneManager";
import { MenusContext } from "../../context/MenusProvider";
import { useFavoritesStore } from "../../stores/useFavorites";
import Cards from "../favorites/Cards";
import Options from "../Filter/Options";

export default function SideMenu({ t, i18n }) {
  const { typesMenuRef, sceneControlsRef } = useContext(MenusContext);

  const [filter, setFilter] = useState({});

  const { isFavoritesMenuOpen, closeFavorite } = useFavoritesStore(
    useShallow((state) => ({
      isFavoritesMenuOpen: state.isFavoritesMenuOpen,
      closeFavorite: state.closeFavorite,
    })),
  );

  const { isFilterOpen, currentScene, closeFilter } = useControlsStore(
    useShallow((state) => ({
      currentScene: state.currentScene,
      isFilterOpen: state.isFilterOpen,
      closeFilter: state.closeFilter,
      toggleOpenFilter: state.toggleOpenFilter,
    })),
  );

  const handleClick = () => {
    setFilter({});
    closeFilter();
    closeFavorite();
    typesMenuRef.current.classList.add("types-hide");

    const currentSvg = sceneRegistry.svgs[`svg-${currentScene + 1}`];

    if (currentSvg) {
      currentSvg.classList.add("hidden");
    }

    if (sceneControlsRef.current)
      sceneControlsRef.current.classList.remove("hide-scene-controls");

    // if (advancedControlsRef)
    //   advancedControlsRef.current.classList.remove("hide-advanced-controls");
  };

  const handleHide = () => {
    typesMenuRef.current.classList.toggle("types-close");
    // toggleOpenFilter();
  };
  return (
    <div
      ref={typesMenuRef}
      className={`types-hide h-full mx-auto flex flex-col flex-[1_1_auto] overflow-hidden group pointer-events-none relative z-0 overflow-auto`}
    >
      <button
        onClick={handleHide}
        className="absolute w-fit mx-auto lg:py-3.5 mobile-view:px-1.5 lg:px-3.5 mobile-view:py-1.5 p-2 bg-dark-blue lg:rounded-2xl mobile-view:rounded-xl rounded-xl cursor-pointer group-[&.types-hide]:opacity-0 transition-opacity duration-150 group-[&.types-hide]:pointer-events-none z-50 pointer-events-auto"
      >
        <svg
          className="hidden group-[&.types-close]:block max-lg:size-3 mobile-view:size-3 max-md:size-3"
          width="22"
          height="16"
          viewBox="0 0 22 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.26387 8.71318C1.12769 8.49754 1.05959 8.38972 1.02147 8.22342C0.992842 8.0985 0.992842 7.9015 1.02147 7.77658C1.05959 7.61028 1.12769 7.50246 1.26387 7.28682C2.38928 5.50484 5.73915 1 10.8442 1C15.9492 1 19.299 5.50484 20.4244 7.28682C20.5606 7.50246 20.6287 7.61028 20.6668 7.77658C20.6955 7.9015 20.6955 8.0985 20.6668 8.22342C20.6287 8.38972 20.5606 8.49754 20.4244 8.71318C19.299 10.4952 15.9492 15 10.8442 15C5.73915 15 2.38928 10.4952 1.26387 8.71318Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.8442 11C12.501 11 13.8442 9.65685 13.8442 8C13.8442 6.34315 12.501 5 10.8442 5C9.1873 5 7.84415 6.34315 7.84415 8C7.84415 9.65685 9.1873 11 10.8442 11Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          className="group-[&.types-close]:hidden max-lg:size-3 mobile-view:size-3 max-md:size-3"
          width="22"
          height="20"
          viewBox="0 0 22 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.58669 3.09232C9.99311 3.03223 10.4124 3 10.8442 3C15.9492 3 19.299 7.50484 20.4244 9.28682C20.5607 9.5025 20.6288 9.61034 20.6669 9.77667C20.6955 9.90159 20.6955 10.0987 20.6668 10.2236C20.6287 10.3899 20.5601 10.4985 20.4229 10.7156C20.1231 11.1901 19.6659 11.8571 19.0602 12.5805M5.56807 4.71504C3.406 6.1817 1.9382 8.21938 1.26486 9.28528C1.12803 9.50187 1.05962 9.61016 1.02149 9.77648C0.992847 9.9014 0.992836 10.0984 1.02146 10.2234C1.05958 10.3897 1.12768 10.4975 1.26388 10.7132C2.38929 12.4952 5.73916 17 10.8442 17C12.9026 17 14.6756 16.2676 16.1326 15.2766M1.84417 1L19.8442 19M8.72285 7.87868C8.17995 8.42157 7.84417 9.17157 7.84417 10C7.84417 11.6569 9.18731 13 10.8442 13C11.6726 13 12.4226 12.6642 12.9655 12.1213"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div
        id="filter-menu"
        className="pointer-events-auto border will-change-[opacity_transform] border-light-blue/50 w-fit top-0 radial-bg backdrop-blur-[2px] shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),0_0_48.4px_0_rgba(255,255,255,0.25)_inset] transition-[transform_opacity] duration-300 ease-in-out landscape:[transform:translate(0,0)] overflow-auto pb-6 types-menu select-none flex-[1_1_auto] rounded-2xl"
      >
        <button
          onClick={handleClick}
          className="absolute lg:top-2 lg:right-2 mobile-view:top-1 top-1 mobile-view:right-2 right-2 transition-transform hover:scale-90 hover:rotate-180 duration-300 ease-in-out cursor-pointer z-40 hide-element"
        >
          <svg
            className="size-8 mobile-view:size-5 max-lg:size-5"
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 200 200"
            fill="none"
          >
            <path
              d="M113.268 100.003L150.378 62.8937C152.139 61.1356 153.129 58.7499 153.132 56.2614C153.134 53.7728 152.147 51.3854 150.389 49.6242C148.631 47.863 146.245 46.8723 143.757 46.8701C141.268 46.8679 138.881 47.8544 137.12 49.6125L100.01 86.7218L62.901 49.6125C61.1398 47.8513 58.7511 46.8618 56.2604 46.8618C53.7697 46.8618 51.381 47.8513 49.6198 49.6125C47.8586 51.3737 46.8691 53.7624 46.8691 56.2531C46.8691 58.7438 47.8586 61.1325 49.6198 62.8937L86.7292 100.003L49.6198 137.112C47.8586 138.874 46.8691 141.262 46.8691 143.753C46.8691 146.244 47.8586 148.632 49.6198 150.394C51.381 152.155 53.7697 153.144 56.2604 153.144C58.7511 153.144 61.1398 152.155 62.901 150.394L100.01 113.284L137.12 150.394C138.881 152.155 141.27 153.144 143.76 153.144C146.251 153.144 148.64 152.155 150.401 150.394C152.162 148.632 153.152 146.244 153.152 143.753C153.152 141.262 152.162 138.874 150.401 137.112L113.268 100.003Z"
              fill="white"
            />
          </svg>
        </button>

        <div className="overflow-auto hide-element lg:py-6 mobile-view:py-2 py-2">
          <Cards className={isFavoritesMenuOpen ? "" : "hidden!"} />

          <Options
            className={isFilterOpen ? "" : "hidden!"}
            t={t}
            i18n={i18n}
            filter={filter}
            setFilter={setFilter}
            isFilterOpen={isFilterOpen}
            currentScene={currentScene}
            isFavoriteOpen={isFavoritesMenuOpen}
          />
        </div>
      </div>
    </div>
  );
}
