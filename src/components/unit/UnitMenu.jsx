import Form from "../form/Form";
import UnitGallery from "./UnitGallery";
import Scene from "../3d/Scene";
import useUnitStore from "../../stores/useUnitStore";

import { formatNumber } from "../../utils/helpers";
import { deactiveCurrentScene } from "../global/SceneManager";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import FavoriteIcon from "../favorites/FavoriteIcon";

function Btns({ handleOpenForm, handleOpenGallery, className, unit, t }) {
  const unitId = unit?.id;

  const setUnitData = useUnitStore((state) => state.setUnit);

  const setUnit = (e) => {
    e.preventDefault();
    window.localStorage.setItem("currentUnit", unitId);
    setTimeout(() => {
      window.location.href = "https://interior.vr-twins.com/";
    }, 0);
  };

  return (
    <div
      className={`lg:[background:radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.00)_100%),rgba(152,204,253,0.08)] w-full rounded-full mx-auto lg:backdrop-blur-sm lg:[box-shadow:0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),0_0_48.4px_0_rgba(255,255,255,0.25)_inset] text-white flex justify-evenly lg:px-6 lg:py-4.5 mobile-view:p-0! mobile-view:text-[0.6rem] text-center max-lg:text-[0.6rem] max-lg:space-x-1 mobile-view:space-x-1 mobile-view:shadow-none mobile-view:backdrop-blur-none mobile-view:bg-none ${className}`}
    >
      <button
        id="interest-btn"
        onClick={() => {
          setUnitData(unit);
          handleOpenForm();
        }}
        className="[background:linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_100%),rgba(152,204,253,0.7)] lg:px-10 lg:py-3 mobile-view:px-1.5 mobile-view:py-1 px-1.5 py-1 lg:rounded-full cursor-pointer hover:opacity-70 transition-opacity duration-300 mobile-view:rounded-md rounded-md"
      >
        {t("interest")}
      </button>

      <button
        id="interior-btn"
        onClick={setUnit}
        className="[background:linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_100%),rgba(152,204,253,0.7)] lg:px-10 lg:py-3 mobile-view:px-1.5 mobile-view:py-1 px-1.5 py-1 lg:rounded-full cursor-pointer hover:opacity-70 transition-opacity duration-300 mobile-view:rounded-md rounded-md"
      >
        {t("interior")}
      </button>

      <button
        id="media-btn"
        onClick={handleOpenGallery}
        className="[background:linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_100%),rgba(152,204,253,0.7)] lg:px-10 lg:py-3 mobile-view:px-1.5 mobile-view:py-1 px-1.5 py-1 lg:rounded-full cursor-pointer hover:opacity-70 transition-opacity duration-300 mobile-view:rounded-md rounded-md"
      >
        {t("media")}
      </button>
    </div>
  );
}

export default function UnitMenu({ unit, loading, handleClose, open }) {
  const {
    isFormOpen,
    closeForm,
    openForm,
    isGalleryOpen,
    openGallery,
    closeGallery,
    open3D,
    close3D,
    is3dOpen,
  } = useUnitStore();

  const { t, i18n } = useTranslation("translation", { keyPrefix: "Units" });

  const isAr = i18n.language == "ar";

  const [isMobileLayout, setIsMobileLayout] = useState(false);

  useEffect(() => {
    const mqMaxLg = window.matchMedia("(max-width: 1024px)");
    const mqMobileView = window.matchMedia(
      "(orientation: landscape) and (max-height: 600px) and (max-width: 1200px)",
    );

    const check = () => {
      setIsMobileLayout(mqMaxLg.matches || mqMobileView.matches);
    };

    check();

    mqMaxLg.addEventListener("change", check);
    mqMobileView.addEventListener("change", check);

    return () => {
      mqMaxLg.removeEventListener("change", check);
      mqMobileView.removeEventListener("change", check);
    };
  }, []);

  return (
    <>
      <div
        className={`fixed top-0 right-0 w-max h-screen h-svh z-50 translate-x-15 opacity-0 pointer-events-none transition-[translate,opacity] duration-400 ${
          open ? "pointer-events-auto! opacity-100! translate-x-0!" : ""
        }`}
      >
        <div
          className={`border will-change-transform lg:py-6 lg:px-6 mobile-view:px-3 mobile-view:py-3 px-3 py-3 pb-0.5 mobile-view:pb-0.5 font-bold border-light-blue/50  absolute lg:top-10 mobile-view:top-3 top-3 lg:right-10 mobile-view:right-3 right-3 radial-bg backdrop-blur-[2px] lg:rounded-4xl rounded-3xl mobile-view:rounded-3xl shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),0_0_48.4px_0_rgba(255,255,255,0.25)_inset] transition-[transform_opacity] duration-300 ease-in-out ${
            isGalleryOpen || isFormOpen ? "opacity-0" : ""
          }`}
        >
          <div
            id="unit-menu"
            className="absolute top-0 left-0 w-full h-full -translate-x-15 pointer-events-none"
          />
          <div
            className={`absolute top-1/2 left-1/2 -translate-1/2 w-full ${
              loading ? "" : "hidden"
            }`}
          >
            <div className="loader mx-auto bg-white!" />
          </div>

          <div
            className={`transition-opacity duration-300 ${
              loading ? "opacity-20" : ""
            }`}
          >
            <button
              onClick={handleClose}
              className="absolute lg:top-5 mobile-view:top-1 top-1 lg:right-5 mobile-view:right-3 right-3 transition-transform hover:scale-90 hover:rotate-180 duration-300 ease-in-out cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 200 200"
                fill="none"
                className="max-lg:size-6 mobile-view:size-6"
              >
                <path
                  d="M113.268 100.003L150.378 62.8937C152.139 61.1356 153.129 58.7499 153.132 56.2614C153.134 53.7728 152.147 51.3854 150.389 49.6242C148.631 47.863 146.245 46.8723 143.757 46.8701C141.268 46.8679 138.881 47.8544 137.12 49.6125L100.01 86.7218L62.901 49.6125C61.1398 47.8513 58.7511 46.8618 56.2604 46.8618C53.7697 46.8618 51.381 47.8513 49.6198 49.6125C47.8586 51.3737 46.8691 53.7624 46.8691 56.2531C46.8691 58.7438 47.8586 61.1325 49.6198 62.8937L86.7292 100.003L49.6198 137.112C47.8586 138.874 46.8691 141.262 46.8691 143.753C46.8691 146.244 47.8586 148.632 49.6198 150.394C51.381 152.155 53.7697 153.144 56.2604 153.144C58.7511 153.144 61.1398 152.155 62.901 150.394L100.01 113.284L137.12 150.394C138.881 152.155 141.27 153.144 143.76 153.144C146.251 153.144 148.64 152.155 150.401 150.394C152.162 148.632 153.152 146.244 153.152 143.753C153.152 141.262 152.162 138.874 150.401 137.112L113.268 100.003Z"
                  fill="white"
                />
              </svg>
            </button>

            <FavoriteIcon unitId={unit?.id} />

            <h2 className="lg:text-xl mobile-view:text-xs text-xs text-white border-b-2  border-b-light-blue lg:pb-2 mobile-view:pb-0.5 pb-0.5 lg:mb-8 mobile-view:mb-3 mb-3">
              {unit?.unit_no || t("unitName")}
            </h2>

            <figure className="flex items-start lg:gap-5 mobile-view:gap-2.5 gap-2.5 lg:mb-8 mobile-view:mb-3 mb-3">
              <div className="text-center">
                <button
                  title="unit model image"
                  onClick={() => {
                    open3D();
                    deactiveCurrentScene();
                  }}
                >
                  <img
                    id="model-btn"
                    src="/imgs/units/unit-model.webp"
                    alt="unit model image"
                    className="lg:max-w-70 mobile-view:max-w-35 max-w-35"
                  />
                </button>

                {isMobileLayout && (
                  <Btns
                    t={t}
                    className="lg:hidden mobile-view:flex"
                    unit={unit}
                    handleOpenForm={openForm}
                    handleOpenGallery={openGallery}
                  />
                )}
              </div>

              <figcaption className="w-max">
                <ul
                  className={`${isAr ? "[direction:rtl]" : ""} lg:space-y-2.5 mobile-view:space-y-1 space-y-1 text-shadow-[0_0_1px_rgba(0,0,0,1)] text-white lg:text-lg mobile-view:text-[0.7rem] text-[0.7rem]`}
                >
                  <li className="flex justify-between lg:gap-10 mobile-view:gap-3 gap-3 [background:radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.00)_100%)] border-b border-gray-300/80 rounded-lg lg:px-4 px-1.5 mobile-view:px-1.5 py-1">
                    <span>{t("bedrooms")}</span>
                    <span>{unit?.bedrooms_count || 0}</span>
                  </li>
                  <li className="flex justify-between lg:gap-10 mobile-view:gap-3 gap-3 [background:radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.00)_100%)] border-b border-gray-300/80 rounded-lg lg:px-4 px-1.5 mobile-view:px-1.5 py-1">
                    <span>{t("bathrooms")}</span>
                    <span>{unit?.bathrooms_count || 0}</span>
                  </li>
                  <li className="flex justify-between lg:gap-10  mobile-view:gap-3 gap-3 [background:radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.00)_100%)] border-b border-gray-300/80 rounded-lg lg:px-4 mobile-view:px-1.5 px-1.5 py-1">
                    <span>{t("surface")}</span>
                    <span>
                      {unit?.surface || 0} {""}
                      {t("m")}
                    </span>
                  </li>

                  <li
                    className={`flex justify-between lg:gap-10  mobile-view:gap-3 gap-3 [background:radial-gradient(83.12%_98.09%_at_112.61%_30.33%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.00)_100%)] border-b border-gray-300/80 rounded-lg lg:px-4 px-1.5 mobile-view:px-1.5 py-1 ${isAr ? "[direction:rtl]" : ""}`}
                  >
                    <span>{t("price")}</span>
                    <span>
                      {formatNumber(unit?.price || 0)} {""}
                      {t("SAR")}
                    </span>
                  </li>
                </ul>
              </figcaption>
            </figure>

            {!isMobileLayout && (
              <Btns
                t={t}
                className="max-lg:hidden mobile-view:hidden"
                unit={unit}
                handleOpenForm={openForm}
                handleOpenGallery={openGallery}
              />
            )}
          </div>
        </div>
      </div>

      {isFormOpen && <Form handleClose={closeForm} />}
      {isGalleryOpen && <UnitGallery closeHandler={closeGallery} />}
      {is3dOpen && <Scene t={t} is3dOpen={is3dOpen} setIs3dOpen={close3D} />}
    </>
  );
}
