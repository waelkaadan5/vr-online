import { createContext, useRef, useState } from "react";

export const MenusContext = createContext();

export function MenusProvider({ children }) {
  const aboutMenuRef = useRef(null);
  const aboutOverlayRef = useRef(null);
  const timeBtnRef = useRef(null);
  const typesMenuRef = useRef(null);
  const sideMenuRef = useRef(null);
  const SideMenuBtnRef = useRef(null);
  const sceneControls = useRef(null);
  const projectControls = useRef(null);

  const [sceneNumber, setSceneNumber] = useState(2);

  return (
    <MenusContext.Provider
      value={{
        sideMenuRef,
        aboutMenuRef,
        aboutOverlayRef,
        timeBtnRef,
        typesMenuRef,
        SideMenuBtnRef,
        sceneControls,
        projectControls,
        setSceneNumber,
        sceneNumber,
      }}
    >
      {children}
    </MenusContext.Provider>
  );
}
