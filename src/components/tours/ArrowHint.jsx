import { motion } from "framer-motion";
import { useEffect } from "react";

const Arrow = ({ direction = "right" }) => {
  const rotateMap = {
    right: "rotate-0",
    left: "rotate-180",
    top: "-rotate-90",
    bottom: "rotate-90",
  };

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 24 24"
      fill="none"
      className={`text-gray-300 rotate-180 ${rotateMap[direction]}`}
    >
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const AnimatedArrow = ({ direction }) => (
  <motion.div
    animate={{ x: [0, 10, 0] }}
    transition={{
      duration: 1.2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <Arrow direction={direction} />
  </motion.div>
);

export default function ArrowHint({
  text,
  steps,
  currentStep,
  buttonText,
  onClick,
  hasGlow = true,
  isLoading = false,
  direction = "right",
  hasNextBtn = true,
  hasArrorw = true,
}) {
  useEffect(() => {
    if (!hasGlow) return;
    steps.forEach((s) => {
      document.querySelector(s.selector)?.classList.remove("glow-ele");
    });
    const current = steps[currentStep];
    if (current.notAnimate) return;
    document.querySelector(current.selector)?.classList.add("glow-ele");
  }, [currentStep]);
  return (
    <motion.div className="flex relative items-start gap-3">
      {isLoading && (
        <div className="absolute top-1/2 left-1/2 w-full h-full -translate-1/2">
          <div className="loader"></div>
        </div>
      )}
      <div
        className={`transition-200 ${!hasArrorw ? "opacity-0 invisible" : isLoading ? "opacity-50" : ""}`}
      >
        <AnimatedArrow direction={direction} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`space-y-3 ${isLoading ? "opacity-50" : ""}`}
      >
        <p className="bg-white max-lg:text-xs mobile-view:text-xs leading-loose w-max lg:px-4 lg:py-3 mobile-view:p-2 p-2 lg:rounded-xl rounded-md mobile-view:rounded-md shadow-xl">
          {text}
        </p>

        <div>
          <button
            className={`mx-auto lg:text-lg text-xs mobile-view:text-xs rounded-lg dark-bg px-6 py-1.5 cursor-pointer text-center block w-fit text-white shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),inset_0_0_48.4px_0_rgba(255,255,255,0.25)] ${!hasNextBtn ? "opacity-0 invisible" : ""}`}
            onClick={onClick}
          >
            {buttonText}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
