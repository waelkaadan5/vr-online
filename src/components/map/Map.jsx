import BackBtn from "../global/BackBtn";
import LoadingScreen from "../global/LoadingScreen";

import { useContext } from "react";
import { VistaContext } from "../../context/VistaProvider";
import { MenusContext } from "../../context/MenusProvider";

export default function Map() {
  const { openMap, setOpenMap } = useContext(VistaContext);
  const { sideMenuRef } = useContext(MenusContext);

  const handleClick = () => {
    sideMenuRef.current.classList.remove("hide-opacity");
    setOpenMap(false);
  };

  if (!openMap) return null;
  return (
    <div className="w-screen h-screen absolute top-0 left-0 z-10 bg-amber-200">
      <LoadingScreen />
      <BackBtn onClick={handleClick} />

      <iframe
        src="https://development.vr-twins.com/map/"
        className="w-full h-full border-0 absolute"
        allowFullScreen
      />
    </div>
  );
}
