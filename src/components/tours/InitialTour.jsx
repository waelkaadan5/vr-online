import ArrowHint from "./ArrowHint";

import { TourProvider, useTour } from "@reactour/tour";
import { useContext } from "react";
import { MenusContext } from "../../context/MenusProvider";
import { useTranslation } from "react-i18next";
import {
  activeScene,
  deactiveScene,
  sceneRegistry,
} from "../global/SceneManager";

const StartInitialTour = ({ t, SideMenuBtnRef, changeScene }) => {
  const { setIsOpen, isOpen } = useTour();

  return (
    <button
      onClick={() => {
        setIsOpen(true);
        SideMenuBtnRef.current.classList.remove("menu-open");
        changeScene(1);
      }}
      className={`fixed ${isOpen ? "opacity-0" : ""} duration-200 transition-opacity z-50 lg:bottom-10 lg:right-10 mobile-view:bottom-6 mobile-view:right-6 cursor-pointer dark-bg text-white rounded-xl px-6 py-3 shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25)]`}
    >
      {t("start")}
    </button>
  );
};

const EndInitialTour = ({ t, SideMenuBtnRef, changeScene }) => {
  const { setIsOpen, isOpen, setCurrentStep } = useTour();

  return (
    <button
      onClick={() => {
        setIsOpen(false);
        SideMenuBtnRef.current.classList.remove("menu-open");
        changeScene(1);
        setCurrentStep(0);
      }}
      className={`fixed ${!isOpen ? "opacity-0 pointer-events-none" : ""} duration-200 transition-opacity z-[100000] lg:bottom-10 mobile-view:bottom-6 -translate-x-1/2 left-1/2 cursor-pointer dark-bg text-white rounded-xl px-6 py-3 shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25)] `}
    >
      {t("end")}
    </button>
  );
};

export default function InitialTour() {
  const { SideMenuBtnRef, setSceneNumber } = useContext(MenusContext);

  const changeScene = (number) => {
    if (number == 1) {
      deactiveScene(sceneRegistry.zones);
      activeScene(sceneRegistry.master_plan);
      setSceneNumber(number);
      sceneRegistry.highlights.durar.classList.add("invisible");
    } else {
      deactiveScene(sceneRegistry.master_plan);
      activeScene(sceneRegistry.zones);
      setSceneNumber(2);
      sceneRegistry.highlights.durar.classList.remove("invisible");
    }
  };

  const handleClick = (tour) => {
    let isFirstClick = true;

    if (tour.currentStep == 6) {
      changeScene(2);
      tour.setCurrentStep(tour.currentStep + 1);
    }

    if (tour.currentStep == 1 && isFirstClick) {
      SideMenuBtnRef.current.classList.add("menu-open");
      isFirstClick = false;
      const id = setTimeout(() => {
        tour.setCurrentStep(tour.currentStep + 1);
        clearTimeout(id);
      }, 400);
    }
  };
  const { t } = useTranslation("translation", { keyPrefix: "Tour" });
  const Steps = [
    {
      selector: "#lang-btn",
      content: t("lang"),
    },

    {
      selector: "#menu-btn",
      content: t("menu"),
    },
    {
      selector: "#eye-icon",
      content: t("eye"),
    },

    {
      selector: "#info-icon",
      content: t("info"),
    },
    {
      selector: "#map-icon",
      content: t("map"),
    },
    {
      selector: "#fullscreen",
      content: t("fullscreen"),
    },

    {
      selector: "#eye-icon",
      content: t("show-zones"),
    },

    {
      selector: "#highlight",
      content: t("highlight"),
      position: "right",
    },
  ];

  return (
    <TourProvider
      steps={Steps}
      className="bg-transparent! shadow-none!"
      highlightedMaskClassName="cursor-pointer w-full h-full pointer-events-auto! block!"
      showPrevNextButtons={true}
      showDots={true}
      position="top"
      onClickMask={() => false}
      // maskClassName="before:bg-white before:w-20 before:h-20 before:fixed before:top-0 before:right-0 before:z-20"
      onClickHighlighted={(_e, tour) => {
        handleClick(tour);
      }}
      ContentComponent={(tour) => (
        <>
          <ArrowHint
            buttonText={t("next")}
            hasArrorw={false}
            hasNextBtn={
              (tour.currentStep > 1 && tour.currentStep != 6) ||
              tour.currentStep == 0
            }
            text={Steps[tour.currentStep].content}
            onClick={() => {
              if (tour.currentStep < Steps.length - 1)
                tour.setCurrentStep(tour.currentStep + 1);
              else {
                tour.setCurrentStep(0);
                tour.setIsOpen(false);
                SideMenuBtnRef.current.classList.remove("menu-open");
              }
            }}
          />
        </>
      )}
    >
      <StartInitialTour
        t={t}
        SideMenuBtnRef={SideMenuBtnRef}
        changeScene={changeScene}
      />

      <EndInitialTour
        t={t}
        SideMenuBtnRef={SideMenuBtnRef}
        changeScene={changeScene}
      />
    </TourProvider>
  );
}
