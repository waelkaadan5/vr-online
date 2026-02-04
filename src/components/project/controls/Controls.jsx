import MainControls from "./MainControls";
import SceneControls from "./SceneControls";
import AdvancedControls from "./AdvancedControls";

import { useContext } from "react";
import { MenusContext } from "../../../context/MenusProvider";

export default function Controls() {
  const { sceneControlsRef, projectControls } = useContext(MenusContext);

  return (
    <div
      ref={projectControls}
      className="relative z-50 w-fit pointer-events-none lg:p-8 mobile-view:p-3 p-3 flex flex-col h-svh"
    >
      <SceneControls ref={sceneControlsRef} />

      <MainControls />

      <AdvancedControls />
    </div>
  );
}
