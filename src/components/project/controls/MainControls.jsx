import Time from "./Time";
import ToggleLanguage from "./ToggleLanguage";
import BackBtn from "../../global/BackBtn";
import FullScreenBtn from "../../global/FullScreenBtn";

import { useContext } from "react";
import { MenusContext } from "../../../context/MenusProvider";

export default function MainControls() {
  const { mainControls, setSceneNumber, sceneControlsRef } =
    useContext(MenusContext);

  return (
    <div
      ref={mainControls}
      className="z-2 lg:mb-8 mobile-view:-mb-0.5 -mb-0.5 flex items-center lg:gap-5 mobile-view:gap-0 pointer-events-auto mobile-view:[&_svg]:size-5 mobile-view:[&_.circle]:scale-70 mobile-view:[&_.circle]:size-11 max-lg:[&_svg]:size-5 max-lg:[&_.circle]:scale-70 max-lg:[&_.circle]:size-11 flex-[0_0_auto]"
    >
      <BackBtn
        ClassName="static! left-0! top-0!"
        isLink={true}
        onClick={() => setSceneNumber(1)}
      />

      <FullScreenBtn />

      <ToggleLanguage />

      <Time sceneControlsRef={sceneControlsRef} />
    </div>
  );
}
