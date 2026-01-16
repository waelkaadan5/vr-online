import ImageSlider from "./ImageSlider";

import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { MenusContext } from "../../context/MenusProvider";

function ToggleLanguage() {
  const { i18n } = useTranslation();

  const handleChangeLang = () => {
    i18n.language === "en"
      ? i18n.changeLanguage("ar")
      : i18n.changeLanguage("en");
  };

  return (
    <div className="mx-auto rounded-[3rem] border border-light-blue backdrop-blur-xs lg:px-2.5 mobile-view:px-1.5 px-1.5 lg:py-2 lg:mt-4 xl:-mb-6 lg:w-32 w-20 mobile-view:w-20 [direction:ltr] mobile-view:mt-6 mt-6 toggle-btn">
      <button
        className={`text-white uppercase font-bold lg:size-10 mobile-view:size-7 size-7  max-lg:text-xs mobile-view:text-xs bg-dark-blue rounded-full transition-transform duration-300 cursor-pointer ${
          i18n.language == "ar"
            ? "lg:translate-x-[calc(100%+1.6rem)] mobile-view:translate-x-[calc(100%+0.6rem)] translate-x-[calc(100%+0.6rem)]"
            : ""
        }`}
        onClick={handleChangeLang}
      >
        {i18n.language}
      </button>
    </div>
  );
}

function InfoText() {
  const { t, i18n } = useTranslation("translation", { keyPrefix: "Info" });
  return (
    <figcaption
      className={`space-y-7 select-none text-white text-[1.05rem] [text-shadow:0_0_2px_rgba(0,0,0,0.5)] xl:pr-8 xs:pr-4 overflow-auto max-lg:pb-6 mobile-view:pb-6 ${
        i18n.language == "en" ? "text-left" : "text-right"
      }`}
    >
      <div>
        <h2 className="font-bold lg:mb-3 mobile-view:mb-1.5 mb-1.5 lg:text-xl">
          {t("title1")}
        </h2>
        <p className="leading-[1.65] max-lg:text-xs mobile-view:text-xs">
          {t("description1-1")}
        </p>

        <p className="leading-[1.65] max-lg:text-xs mobile-view:text-xs">
          {t("description1-2")}
        </p>
      </div>

      <div>
        <h2 className="font-bold lg:mb-3 mobile-view:mb-1.5 mb-1.5 lg:text-xl">
          {t("title2")}
        </h2>
        <p className="leading-[1.65] mobile-view:text-xs max-lg:text-xs">
          {t("description2-1")}
        </p>
      </div>
    </figcaption>
  );
}

function AboutWindow() {
  const { aboutOverlayRef, aboutMenuRef, sideMenuRef } =
    useContext(MenusContext);

  const handleClose = () => {
    aboutOverlayRef.current.classList.add("about-overlay-hide");
    aboutMenuRef.current.classList.add("about-menu-hide");
    sideMenuRef.current.classList.replace("hide-opacity", "delay-150");
  };
  return (
    <div
      id="about-overlay"
      ref={aboutOverlayRef}
      className={`xs:bg-black/50 bg-black/60 transition-opacity about-overlay-hide duration-500 fixed top-0 left-0 w-screen h-screen h-svh fullscreen z-100`}
    >
      <div
        id="about-menu"
        ref={aboutMenuRef}
        className={`xl:w-7xl w-[95%] max-xl:h-[70vh] max-xs:h-full mobile-view:h-[80%]! mobile-view:w-[80%]! mobile-view:max-md:w-[95%]! about-menu-hide xs:rounded-[3rem] absolute top-1/2 left-1/2 radial-bg border border-border xl:p-12 lg:p-7 mobile-view:p-4 p-4 [direction:ltr] transition-transform duration-500 [transform:translate(-50%,-50%)] grid items-start min-h-0 will-change-transform`}
      >
        <button
          onClick={handleClose}
          className="absolute lg:top-3 lg:right-4 mobile-view:top-1.5 top-1.5 mobile-view:right-3 right-3 z-50 cursor-pointer transition-transform hover:scale-90 hover:rotate-180 duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="42"
            height="42"
            className="mobile-view:size-9 max-lg:size-9"
            viewBox="0 0 200 200"
            fill="none"
          >
            <path
              d="M113.268 100.003L150.378 62.8937C152.139 61.1356 153.129 58.7499 153.132 56.2614C153.134 53.7728 152.147 51.3854 150.389 49.6242C148.631 47.863 146.245 46.8723 143.757 46.8701C141.268 46.8679 138.881 47.8544 137.12 49.6125L100.01 86.7218L62.901 49.6125C61.1398 47.8513 58.7511 46.8618 56.2604 46.8618C53.7697 46.8618 51.381 47.8513 49.6198 49.6125C47.8586 51.3737 46.8691 53.7624 46.8691 56.2531C46.8691 58.7438 47.8586 61.1325 49.6198 62.8937L86.7292 100.003L49.6198 137.112C47.8586 138.874 46.8691 141.262 46.8691 143.753C46.8691 146.244 47.8586 148.632 49.6198 150.394C51.381 152.155 53.7697 153.144 56.2604 153.144C58.7511 153.144 61.1398 152.155 62.901 150.394L100.01 113.284L137.12 150.394C138.881 152.155 141.27 153.144 143.76 153.144C146.251 153.144 148.64 152.155 150.401 150.394C152.162 148.632 153.152 146.244 153.152 143.753C153.152 141.262 152.162 138.874 150.401 137.112L113.268 100.003Z"
              fill="white"
            />
          </svg>
        </button>
        <figure className="sm:rounded-[3rem] xl:py-8 lg:py-4 mobile-view:py-2 py-2 xs:border border-border grid grid-cols-2 xs:justify-center md:gap-8 gap-4 min-h-0 h-full grid-rows-1">
          <ImageSlider />

          <InfoText />
        </figure>

        <ToggleLanguage />
      </div>
    </div>
  );
}

export default function About() {
  return <AboutWindow />;
}
