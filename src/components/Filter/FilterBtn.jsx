import useControlsStore from "../../stores/useControlsStore";

import { useShallow } from "zustand/shallow";
import { sceneRegistry } from "../global/SceneManager";
import { MenusContext } from "../../context/MenusProvider";
import { useContext, useEffect } from "react";
import { useFavoritesStore } from "../../stores/useFavorites";

export default function FilterBtn({ t }) {
  const {
    typesMenuRef,
    sceneControlsRef,
    favoritesMenuRef,
    advancedControlsRef,
  } = useContext(MenusContext);

  const { closeFavorite, isFavoritesMenuOpen } = useFavoritesStore(
    useShallow((state) => ({
      closeFavorite: state.closeFavorite,
      isFavoritesMenuOpen: state.isFavoritesMenuOpen,
    })),
  );

  const { toggleOpenFilter, currentScene, isFilterOpen } = useControlsStore(
    useShallow((state) => ({
      toggleOpenFilter: state.toggleOpenFilter,
      currentScene: state.currentScene,
      isFilterOpen: state.isFilterOpen,
    })),
  );

  const closeFavoriteHandler = () => {
    closeFavorite();
    if (favoritesMenuRef.current) {
      favoritesMenuRef.current.classList.add("types-hide");
      favoritesMenuRef.current.classList.remove("types-close");
    }
  };

  useEffect(() => {
    if (isFavoritesMenuOpen) return;
    if (isFilterOpen) {
      if (typesMenuRef.current)
        typesMenuRef.current.classList.remove("types-hide");
    } else {
      if (typesMenuRef.current)
        typesMenuRef.current.classList.add("types-hide");

      if (sceneControlsRef)
        sceneControlsRef.current.classList.remove("hide-scene-controls");
    }
  }, [isFilterOpen]);

  const handleClick = () => {
    // closeFavoriteHandler();
    toggleOpenFilter();
    closeFavorite();

    const currentSvg = sceneRegistry.svgs[`svg-${currentScene + 1}`];

    if (currentSvg) currentSvg.classList.toggle("hidden", isFilterOpen);

    if (sceneControlsRef)
      sceneControlsRef.current.classList.add("hide-scene-controls");

    // if (advancedControlsRef)
    //   advancedControlsRef.current.classList.add("hide-advanced-controls");
  };

  return (
    <button
      id="filter-btn"
      onClick={handleClick}
      className={`advanced-controls-btn dark-bg ${isFilterOpen ? "bg-gray-700!" : ""}`}
    >
      {t("filter")}
    </button>
  );
}
