import { useFavoritesStore } from "../../stores/useFavorites";
import useControlsStore from "../../stores/useControlsStore";
import { useShallow } from "zustand/shallow";
import { useContext, useEffect } from "react";
import { MenusContext } from "../../context/MenusProvider";
import { sceneRegistry } from "../global/SceneManager";

export default function FavoriteBtn({ t }) {
  const { typesMenuRef, favoritesMenuRef, sceneControlsRef } =
    useContext(MenusContext);

  const { toggleFavorite, isFavoritesMenuOpen } = useFavoritesStore(
    useShallow((state) => ({
      toggleFavorite: state.toggleFavorite,
      isFavoritesMenuOpen: state.isFavoritesMenuOpen,
    })),
  );

  const closeFilter = useControlsStore((state) => state.closeFilter);
  const isFilterOpen = useControlsStore((state) => state.isFilterOpen);
  const currentScene = useControlsStore((state) => state.currentScene);

  const closeFilterHandler = () => {
    closeFilter();
    if (typesMenuRef.current) {
      typesMenuRef.current.classList.add("types-hide");
      typesMenuRef.current.classList.remove("types-close");
    }
  };

  useEffect(() => {
    if (isFilterOpen) return;
    if (isFavoritesMenuOpen) {
      if (typesMenuRef.current)
        typesMenuRef.current.classList.remove("types-hide");
    } else {
      if (typesMenuRef.current)
        typesMenuRef.current.classList.add("types-hide");

      if (sceneControlsRef)
        sceneControlsRef.current.classList.remove("hide-scene-controls");
    }
  }, [isFavoritesMenuOpen]);

  const handleClick = () => {
    // closeFilterHandler();
    toggleFavorite();
    closeFilter();

    const currentSvg = sceneRegistry.svgs[`svg-${currentScene + 1}`];

    if (currentSvg) currentSvg.classList.add("hidden", isFilterOpen);

    if (sceneControlsRef)
      sceneControlsRef.current.classList.remove("hide-scene-controls");

    // if (isFavoritesMenuOpen) {
    //   typesMenuRef.current.classList.add("types-hide");
    // } else {
    //   typesMenuRef.current.classList.remove("types-hide");
    // }
  };

  return (
    <button
      id="favorites-btn"
      onClick={handleClick}
      className={`advanced-controls-btn dark-bg ${isFavoritesMenuOpen ? "bg-gray-700!" : ""}`}
    >
      {t("favorites")}
    </button>
  );
}
