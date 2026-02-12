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
      className={`fixed ${isOpen ? "opacity-0" : ""} duration-300 transition-all z-50 lg:bottom-10 lg:right-10 mobile-view:bottom-6 mobile-view:right-6 bottom-10 right-10 cursor-pointer dark-bg text-white lg:rounded-xl mobile-view:rounded-lg rounded-lg lg:px-6 lg:py-3 mobile-view:px-3.5 px-3.5 mobile-view:py-2.5 py-2.5 lg:shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_20px_0_#37475f] mobile-view:text-[0.7rem] max-lg:text-[0.7rem] hover:scale-105 active:scale-105 shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_30px_0_#37475f]`}
    >
      {t("start")}
    </button>
  );
};

const EndInitialTour = ({ t, SideMenuBtnRef, changeScene, onClickClose }) => {
  const { setIsOpen, isOpen, setCurrentStep } = useTour();

  return (
    <button
      onClick={() => {
        setIsOpen(false);
        SideMenuBtnRef.current.classList.remove("menu-open");
        changeScene(1);
        setCurrentStep(0);
        onClickClose();
      }}
      className={`fixed ${!isOpen ? "opacity-0 pointer-events-none" : ""} duration-200 transition-opacity z-[100000] lg:rounded-xl rounded-lg lg:bottom-10 mobile-view:bottom-6 -translate-x-1/2 left-1/2 cursor-pointer bottom-10 dark-bg text-white lg:px-6 lg:py-3 mobile-view:px-3.5 px-3.5 mobile-view:py-2.5 py-2.5 lg:shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_20px_0_#37475f] mobile-view:text-[0.7rem] max-lg:text-[0.7rem] hover:scale-105 active:scale-105 shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_30px_0_#37475f]`}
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
      notAnimate: true,
    },
  ];

  const onClickClose = () => {
    Steps.forEach((s) => {
      document.querySelector(s.selector)?.classList.remove("glow-ele");
    });
  };

  return (
    <TourProvider
      steps={Steps}
      className="bg-transparent! shadow-none!"
      // highlightedMaskClassName="cursor-pointer w-full h-full pointer-events-auto! block!"
      maskClassName="opacity-0!"
      highlightedMaskClassName="cursor-pointer w-full h-full pointer-events-auto! block!"
      showPrevNextButtons={true}
      showDots={true}
      onClickClose={onClickClose}
      position="top"
      onClickMask={() => false}
      // maskClassName="before:bg-white before:w-20 befre:h-20 before:fixed before:top-0 before:right-0 before:z-20"
      onClickHighlighted={(_e, tour) => {
        handleClick(tour);
      }}
      ContentComponent={(tour) => {
        return (
          <>
            <ArrowHint
              steps={Steps}
              currentStep={tour.currentStep}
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
                  onClickClose();
                  tour.setCurrentStep(0);
                  tour.setIsOpen(false);
                  SideMenuBtnRef.current.classList.remove("menu-open");
                }
              }}
            />
          </>
        );
      }}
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
        onClickClose={onClickClose}
      />
    </TourProvider>
  );
}
