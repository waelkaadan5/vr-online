import BackBtn from "../global/BackBtn";
import LoadingScreen from "../global/LoadingScreen";

import { useContext } from "react";
import { VistaContext } from "../../context/VistaProvider";
import { MenusContext } from "../../context/MenusProvider";

export default function View() {
  const { openView, setOpenView } = useContext(VistaContext);
  const { sideMenuRef } = useContext(MenusContext);

  const handleClick = () => {
    sideMenuRef.current.classList.remove("hide-opacity");
    setOpenView(false);
  };

  if (!openView) return null;
  return (
    <div className="w-full h-screen">
      <LoadingScreen />
      <BackBtn
        ClassName="lg:left-[unset]! left-[unset]! lg:right-10 mobile-view:right-4 right-4 lg:top-5! top-2.5! mobile-view:top-2.5! rotate-y-180 z-40"
        onClick={handleClick}
      />
      <iframe
        src="https://human-view.vr-twins.com"
        className="w-full h-full border-0 relative"
        allowFullScreen
      />
    </div>
  );
}
