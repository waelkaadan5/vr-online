import BackBtn from "../global/BackBtn";
import LoadingScreen from "../global/LoadingScreen";
import useMapStore from "../../stores/useMapStore";

import { useContext } from "react";
import { MenusContext } from "../../context/MenusProvider";

export default function Map() {
  const isMapOpen = useMapStore((state) => state.isMapOpen);
  const closeMap = useMapStore((state) => state.closeMap);

  const { sideMenuRef } = useContext(MenusContext);

  const handleClick = () => {
    sideMenuRef.current.classList.remove("hide-opacity");
    closeMap();
  };

  if (!isMapOpen) return null;
  return (
    <div className="w-screen h-screen absolute top-0 left-0 z-100000">
      <LoadingScreen />
      <BackBtn onClick={handleClick} />

      <iframe
        src="https://development.vr-twins.com/public/map"
        className="w-full h-full border-0 absolute z-50"
        allowFullScreen
      />
    </div>
  );
}
