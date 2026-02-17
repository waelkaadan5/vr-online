import ArrowHint from "./ArrowHint";
import useUnitStore from "../../stores/useUnitStore";
import useControlsStore from "../../stores/useControlsStore";

import { TourProvider, useTour } from "@reactour/tour";
import { useContext } from "react";
import { MenusContext } from "../../context/MenusProvider";
import { useTranslation } from "react-i18next";
import { sceneRegistry } from "../global/SceneManager";
import { useFavoritesStore } from "../../stores/useFavorites";

const StartTour = ({ t, resetAll }) => {
  const { setIsOpen, isOpen } = useTour();

  return (
    <button
      onClick={() => {
        setIsOpen(true);
        resetAll();
      }}
      className={`fixed ${isOpen ? "opacity-0" : ""} duration-300 transition-all z-50 lg:bottom-10 lg:right-10 mobile-view:bottom-6 mobile-view:right-6 cursor-pointer dark-bg text-white lg:rounded-xl mobile-view:rounded-lg rounded-lg lg:px-6 lg:py-3 mobile-view:px-3.5 px-3.5 mobile-view:py-2.5 py-2.5 lg:shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_20px_0_#37475f] mobile-view:text-[0.7rem] max-lg:text-[0.7rem] hover:scale-105 active:scale-105 shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_30px_0_#37475f]`}
    >
      {t("start")}
    </button>
  );
};

const EndTour = ({ t, resetAll }) => {
  const { setIsOpen, isOpen, setCurrentStep } = useTour();

  return (
    <button
      onClick={() => {
        resetAll();
        setCurrentStep(0);
        setIsOpen(false);
      }}
      className={`fixed ${!isOpen ? "opacity-0 pointer-events-none" : ""} duration-200 transition-opacity z-[100000] lg:rounded-xl rounded-lg lg:bottom-10 mobile-view:bottom-6 -translate-x-1/2 left-1/2 cursor-pointer dark-bg text-white lg:px-6 lg:py-3 mobile-view:px-3.5 px-3.5 mobile-view:py-2.5 py-2.5 lg:shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_20px_0_#37475f] mobile-view:text-[0.7rem] max-lg:text-[0.7rem] hover:scale-105 active:scale-105 shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25),0_0_30px_0_#37475f]`}
    >
      {t("end")}
    </button>
  );
};

export default function ProjectTour({ openUnitCard, isLoading, handleClose }) {
  const closeUnitDetails = useUnitStore((s) => s.closeAll);
  const closeFilter = useControlsStore((s) => s.closeFilter);
  const openFilter = useControlsStore((s) => s.openFilter);
  const currentScene = useControlsStore((s) => s.currentScene);
  const closeFavorite = useFavoritesStore((s) => s.closeFavorite);

  const closeAll = () => {
    closeUnitDetails();
    closeFilter();
    closeFilterHandler();
    handleClose();
  };

  const { typesMenuRef, sceneControlsRef, advancedControlsRef } =
    useContext(MenusContext);

  const hideFilter = () => {
    typesMenuRef.current.classList.toggle("types-close");
    closeFilter();
  };

  const openFilterHandler = () => {
    closeFavorite();
    typesMenuRef.current.classList.remove("types-hide");
    const currentSvg = sceneRegistry.svgs[`svg-${currentScene + 1}`];
    if (currentSvg) currentSvg.classList.remove("hidden");
    if (sceneControlsRef) openFilter();
  };

  const closeFilterHandler = () => {
    typesMenuRef.current.classList.add("types-hide");
    const currentSvg = sceneRegistry.svgs[`svg-${currentScene + 1}`];
    typesMenuRef.current.classList.remove("types-close");
    if (currentSvg) currentSvg.classList.add("hidden");
    if (sceneControlsRef) closeFilter();
  };

  const onStartClick = () => {
    closeFilterHandler();
    closeUnitDetails();
    sceneControlsRef.current.classList.remove("hide-scene-controls");
  };

  const { t } = useTranslation("translation", { keyPrefix: "Tour" });
  const Steps = [
    {
      selector: "#time-btn",
      content: t("time"),
    },

    {
      selector: "#filter-btn",
      content: t("filter"),
    },

    {
      selector: "#filter-menu",
      content: t("do-filter"),
    },
    {
      selector: `#units-${currentScene + 1}`,
      content: t("blue-units"),
      position: "center",
    },

    {
      selector: `#units-${currentScene + 1}`,
      content: t("red-units"),
      position: "center",
    },

    {
      selector: "#unit-menu",
      content: t("unit-details"),
      waitForSelector: true,
    },

    {
      selector: "#interest-btn",
      content: t("interest"),
    },

    {
      selector: "#interior-btn",
      content: t("interior"),
    },

    {
      selector: "#media-btn",
      content: t("media"),
    },

    {
      selector: "#model-btn",
      content: t("model"),
    },
  ];

  return (
    <TourProvider
      position="top"
      steps={Steps}
      className="bg-transparent! shadow-none!"
      highlightedMaskClassName="cursor-pointer w-full h-full pointer-events-auto! block!"
      showPrevNextButtons={false}
      maskClassName="z-50!"
      showDots={false}
      onClickMask={() => false}
      onClickHighlighted={(_e, tour) => {
        if (tour.currentStep == 1) {
          openFilterHandler();
          const id = setTimeout(() => {
            tour.setCurrentStep(2);
            clearTimeout(id);
          }, 400);
        }
      }}
      ContentComponent={(tour) => (
        <ArrowHint
          hasGlow={false}
          buttonText={t("next")}
          hasArrorw={[0, 1].includes(tour.currentStep)}
          hasNextBtn={
            ![1].includes(tour.currentStep) ||
            (!isLoading && ![1].includes(tour.currentStep))
          }
          text={Steps[tour.currentStep].content}
          onClick={() => {
            if (isLoading) return;
            if (tour.currentStep == 2) {
              hideFilter();
            }

            if (tour.currentStep < Steps.length - 1) {
              if (tour.currentStep == 4) {
                openUnitCard();
                tour.setCurrentStep(5);

                // tour.setCurrentStep(6);
                // // if (!isLoading) {
                // //   const id = setTimeout(() => {
                // //     tour.setCurrentStep(6);
                // //     clearTimeout(id);
                // //   }, 600);
                // // }

                return;
              }

              tour.setCurrentStep(tour.currentStep + 1);
            } else {
              tour.setCurrentStep(0);
              tour.setIsOpen(false);
              closeAll();
            }
          }}
        />
      )}
    >
      <StartTour t={t} resetAll={onStartClick} />

      <EndTour t={t} resetAll={closeAll} />
    </TourProvider>
  );
}
