import FavoriteIcon from "./FavoriteIcon";
import useUnitStore from "../../stores/useUnitStore";

import { useTranslation } from "react-i18next";
import { formatNumber } from "../../utils/helpers";
import { useFavoritesStore } from "../../stores/useFavorites";
import { useUnits } from "../../hooks/useUnits";

const Card = ({ unit, t }) => {
  const { openForm, openGallery, setUnit: setUnitData } = useUnitStore();

  const setUnit = (e) => {
    e.preventDefault();
    window.localStorage.setItem("currentUnit", unit.id);
    setTimeout(() => {
      window.location.href = "https://interior.vr-twins.com/";
    }, 0);
  };

  return (
    <li className="bg-gradient-to-r from-slate-600 via-slate-500 shadow-lg rounded-lg to-slate-600 lg:p-4 mobile-view:p-2 p-2 w-full">
      <div className="flex items-center justify-between border-b-2 border-b-gray-400 lg:pb-2 mobile-view:pb-0.5 pb-0.5 lg:mb-3 mobile-view:mb-3 mb-3">
        <h2 className="lg:text-lg mobile-view:text-xs text-xs text-white  ">
          {unit.unit_no}
        </h2>

        <FavoriteIcon mainClassName="mb-0.5 cursor-pointer" unitId={unit.id} />
      </div>

      <div className="grid grid-cols-2 gap-2 justify-items-center lg:text-sm text-gray-100 mobile-view:text-xs text-xs">
        <div className="flex gap-x-2 bg-slate-500/50 shadow-xl rounded-md px-2 py-1 items-center">
          <span>{unit?.bedrooms_count}</span>
          <span>{t("bedrooms")}</span>
        </div>

        <div className="flex gap-x-2 bg-slate-500/50 shadow-xl rounded-md px-2 py-1 items-center">
          <span>{unit?.bathrooms_count}</span>
          <span>{t("bathrooms")}</span>
        </div>

        <div className="flex gap-x-2 bg-slate-500/50 shadow-xl rounded-md px-2 py-1 items-center">
          <span>
            {unit?.surface || 0} {""}
            {t("m")}
          </span>
        </div>

        <div className="flex gap-x-2 bg-slate-500/50 shadow-xl rounded-md px-2 py-1 items-center">
          <span>
            {formatNumber(unit?.price || 0)} {""}
            {t("SAR")}
          </span>
        </div>
      </div>

      <div className="flex items-center lg:gap-6 mobile-view:gap-0 gap-0 justify-evenly mt-4 lg:text-sm mobile-view:text-[0.65rem] text-[0.65rem] rounded-md text-slate-100">
        <button
          onClick={() => {
            setUnitData(unit);
            openForm();
          }}
          className="cursor-pointer bg-slate-600 shadow-md px-2.5  lg:py-1.5 mobile-view:py-1 py-1"
        >
          {t("interest")}
        </button>

        <button
          onClick={setUnit}
          className="cursor-pointer bg-slate-600 shadow-md px-2.5  lg:py-1.5 mobile-view:py-1 py-1"
        >
          {t("interior")}
        </button>

        <button
          onClick={openGallery}
          className="cursor-pointer bg-slate-600 shadow-md px-2.5  lg:py-1.5 mobile-view:py-1 py-1"
        >
          {t("media")}
        </button>
      </div>
    </li>
  );
};

export default function Cards({ className = "" }) {
  const { t } = useTranslation("translation", { keyPrefix: "Units" });

  const favorites = useFavoritesStore((state) => state.favorites);

  const { data } = useUnits("durar");

  const favoriteUnits = data?.units?.filter((u) => favorites.includes(u.id));

  if (!favoriteUnits?.length)
    return (
      <h3
        className={`flex flex-col min-w-max lg:gap-7 mobile-view:gap-4 gap-4 lg:p-5 mobile-view:p-3 p-3 mt-3 items-center text-gray-100 justify-center ${className}`}
      >
        {t("no-favorites")}
      </h3>
    );

  return (
    <ul
      className={`flex flex-col min-w-max lg:gap-7 mobile-view:gap-4 gap-4 lg:p-5 mobile-view:p-2 p-2 mt-3 items-center justify-center ${className}`}
    >
      {favoriteUnits?.map((u) => (
        <Card key={u?.id} t={t} unit={u} />
      ))}
    </ul>
  );
}
