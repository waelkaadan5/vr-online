import { createContext, useRef, useState } from "react";

export const MenusContext = createContext();

export function MenusProvider({ children }) {
  const aboutMenuRef = useRef(null);
  const aboutOverlayRef = useRef(null);
  const mainControls = useRef(null);
  const typesMenuRef = useRef(null);
  const sideMenuRef = useRef(null);
  const SideMenuBtnRef = useRef(null);
  const sceneControlsRef = useRef(null);
  const projectControls = useRef(null);
  const advancedControlsRef = useRef(null);
  const favoritesMenuRef = useRef(null);

  const [sceneNumber, setSceneNumber] = useState(2);

  return (
    <MenusContext.Provider
      value={{
        sideMenuRef,
        aboutMenuRef,
        aboutOverlayRef,
        mainControls,
        typesMenuRef,
        SideMenuBtnRef,
        sceneControlsRef,
        projectControls,
        advancedControlsRef,
        favoritesMenuRef,
        setSceneNumber,
        sceneNumber,
      }}
    >
      {children}
    </MenusContext.Provider>
  );
}
