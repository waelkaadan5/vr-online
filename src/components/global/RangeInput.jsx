import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function RangeInput({
  setFilter,
  name,
  valueClassName = "",
  siffix = "",
  min = 0,
  max = 100,
}) {
  const sliderRef = useRef(null);
  const sliderValRef = useRef(0);
  const [showLabel, setShowLabel] = useState(false);
  const [labelValue, setLabelValue] = useState(0);

  const calcLabelPosition = (inputValue) => {
    const min = sliderRef.current?.min ? Number(sliderRef.current.min) : 0;
    const max = sliderRef.current?.max ? Number(sliderRef.current.max) : 100;

    const percentage = ((inputValue - min) / (max - min)) * 100;
    sliderValRef.current = percentage;
    return percentage;
  };

  const onChangeHandler = (e) => {
    const value = Number(e.target.value);
    setLabelValue(value);

    const percentage = calcLabelPosition(value);

    if (sliderRef.current) {
      sliderRef.current.style.setProperty("--value", `${percentage}%`);
    }
  };

  useEffect(() => {
    if (sliderRef.current) {
      const percentage = calcLabelPosition(labelValue);
      sliderRef.current.style.setProperty("--value", `${percentage}%`);
    }
  }, []);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setShowLabel(true)}
      onMouseLeave={() => setShowLabel(false)}
      onTouchStart={() => setShowLabel(true)}
      onTouchEnd={(e) => {
        const field = { [name]: Number(e.target.value) };

        setFilter((prev) => ({ ...prev, ...field }));

        setShowLabel(false);
      }}
      onTouchCancel={() => setShowLabel(false)}
      onMouseUp={(e) => {
        const field = { [name]: Number(e.target.value) };

        setFilter((prev) => ({ ...prev, ...field }));
      }}
    >
      <input
        id="myRange"
        ref={(el) => {
          sliderRef.current = el;
        }}
        type="range"
        min={min}
        max={max}
        style={{ "--value": "0%" }}
        defaultValue={0}
        onChange={(e) => {
          onChangeHandler(e);
        }}
        className="w-full mobile-view:w-[90%]! block mx-auto"
      />

      {showLabel && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute lg:-top-12 mobile-view:-top-7 -top-7 left-0 transform -translate-x-1/2"
          style={{
            left: `calc(${sliderValRef.current}% + (${
              8 - sliderValRef.current * 0.15
            }px))`,
          }}
        >
          <div
            className={`radial-bg min-w-max text-white lg:text-base font-semibold px-2 py-1 rounded-md shadow-sm mobile-view:text-[0.6rem] text-text-[0.6rem] ${valueClassName}`}
          >
            {labelValue.toLocaleString()} {siffix}
          </div>
        </motion.div>
      )}
    </div>
  );
}
