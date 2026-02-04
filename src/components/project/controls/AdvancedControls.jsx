import FilterBtn from "../../Filter/FilterBtn";

import { useContext } from "react";
import { MenusContext } from "../../../context/MenusProvider";
import { useTranslation } from "react-i18next";
import FavoriteBtn from "../../favorites/FavoriteBtn";
import SideMenu from "../../global/SideMenu";

const Btns = ({ t }) => {
  const { advancedControlsRef } = useContext(MenusContext);
  return (
    <div
      ref={advancedControlsRef}
      className="text-white transition-all duration-500! pointer-events-auto w-fit lg:px-5 lg:py-3 lg:space-x-4 space-x-2 flex bg-dark-blue/60 lg:rounded-2xl mobile-view:rounded-md rounded-md shadow-lg lg:mb-6 px-1.5 py-1.5 mobile-view:px-1.5 mobile-view:py-1.5 flex-[0_0_auto] max-lg:mb-2 mobile-view:mb-2"
    >
      <FilterBtn t={t} />

      <FavoriteBtn t={t} />
    </div>
  );
};

export default function AdvancedControls() {
  const { t, i18n } = useTranslation("translation", { keyPrefix: "Units" });
  return (
    <div className="relative mx-auto w-fit overflow-hidden flex flex-col max-lg:flex-[1_1_auto]">
      <Btns t={t} />

      <SideMenu t={t} i18n={i18n} />
    </div>
  );
}
