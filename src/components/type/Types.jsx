import RangeInput from "./PriceRangeInput";

import { useContext, useEffect, useRef, useState } from "react";
import { MenusContext } from "../../context/MenusProvider";
import { sceneRegistry } from "../global/SceneManager";
import { useUnits } from "../../hooks/useUnits";

function Option({ text, field, openFilter, setFilter }) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setIsActive(false);
  }, [openFilter]);

  const handleClick = () => {
    setIsActive((active) => !active);

    setFilter((prev) => {
      const key = field.field;
      const val = field.value;

      const newFilter = { ...(prev || {}) };

      if (!newFilter[key]) {
        newFilter[key] = [val];
      } else {
        if (newFilter[key].includes(val)) {
          newFilter[key] = newFilter[key].filter((v) => v !== val);

          if (newFilter[key].length === 0) delete newFilter[key];
        } else {
          newFilter[key] = [...newFilter[key], val];
        }
      }

      console.log("newFilter:", newFilter);

      return newFilter;
    });
  };

  return (
    <button
      onClick={handleClick}
      className={`type-option ${isActive ? "bg-blue-950!" : ""}`}
    >
      {text}
    </button>
  );
}

function Options({ filter, setFilter, currentScene, openFilter }) {
  const unitsPaths = useRef([]);
  const [isFirstRender, setIsFirstRender] = useState(true);
  const filteredUnits = useRef([]);

  const { data } = useUnits("durar");
  const units = data?.units?.filter((u) => u.id <= 29);

  useEffect(() => {
    if (!openFilter) {
      setIsFirstRender(true);
      return;
    }

    unitsPaths.current = Array.from(
      document.getElementById(`units-${currentScene + 1}`)?.children || []
    );

    if (unitsPaths?.current.length < 1) return;

    if (isFirstRender && units?.length > 0) {
      units.forEach((u) => {
        const unitPath = unitsPaths.current.find((path) => path.id == u.id);
        if (!unitPath) return;
        if (u.available) {
          unitPath.classList.add("available-unit");
          unitPath.dataset.name = u.unit_no;
        } else unitPath.classList.add("sold-unit");
      });

      setIsFirstRender(false);
    }

    if (units?.length && filter) {
      filteredUnits.current = units.filter((u) =>
        Object.keys(filter).every((key) => {
          if (key == "price" || key == "surface") {
            const val = filter[key];

            return u[key] >= val;
          }
          const f = filter[key];
          if (Array.isArray(f)) return f.includes(u[key]);
          return u[key] === f;
        })
      );
      colorizeUnit();
    }
  }, [filter, units, currentScene, openFilter]);

  const colorizeUnit = () => {
    unitsPaths.current?.forEach((path) => {
      path.classList.remove("exclude-unit");
    });

    if (Object.keys(filter)?.length == 0) return;

    unitsPaths.current.forEach((path) => {
      const match = filteredUnits.current.some((unit) => unit.id == path.id);

      if (!match) path.classList.add("exclude-unit");
    });
  };

  return (
    <ul className="grid lg:grid-cols-[repeat(5,minmax(max-content,1fr))] grid-cols-[auto_auto_auto_auto_auto] mobile-view:grid-cols-[auto_auto_auto_auto_auto] lg:gap-12 mobile-view:gap-3 gap-3 text-white xl:text-xl lg:text-lg mobile-view:text-xs w-full min-w-max overflow-x-auto overflow-y-clip lg:pb-1 text-xs">
      <li>
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">Types</h3>
        <div className="grid landscape:grid-cols-[repeat(3,minmax(max-content,1fr))] grid-cols-2 lg:gap-y-3 gap-y-1.5 lg:gap-x-2 mobile-view:gap-y-1.5 mobile-view:gap-x-1 gap-x-1">
          <Option
            openFilter={openFilter}
            text="A"
            field={{ field: "type", value: 0 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="B"
            field={{ field: "type", value: 1 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="C"
            field={{ field: "type", value: 2 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="D"
            field={{ field: "type", value: 3 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="E"
            field={{ field: "type", value: 4 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="F"
            field={{ field: "type", value: 5 }}
            setFilter={setFilter}
          />
        </div>
      </li>
      <li className="flex flex-col">
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">Price</h3>
        <div className="justify-self-center my-auto">
          <RangeInput
            siffix="$"
            setFilter={setFilter}
            name="price"
            max={1000000}
          />
        </div>
      </li>
      <li>
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          Bedrooms
        </h3>
        <div className="grid landscape:grid-cols-[repeat(3,minmax(max-content,1fr))] grid-cols-2 lg:gap-y-3 gap-y-1.5 lg:gap-x-2 mobile-view:gap-y-1.5 mobile-view:gap-x-1 gap-x-1">
          <Option
            openFilter={openFilter}
            text="2"
            field={{ field: "bedrooms_count", value: 2 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="3"
            field={{ field: "bedrooms_count", value: 3 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="4"
            field={{ field: "bedrooms_count", value: 4 }}
            setFilter={setFilter}
          />
        </div>
      </li>
      <li>
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          Bathrooms
        </h3>
        <div className="grid landscape:grid-cols-[repeat(3,minmax(max-content,1fr))] grid-cols-2 lg:gap-y-3 gap-y-1.5 lg:gap-x-2 mobile-view:gap-y-1.5 mobile-view:gap-x-1 gap-x-1">
          <Option
            openFilter={openFilter}
            text="2"
            field={{ field: "bathrooms_count", value: 2 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="3"
            field={{ field: "bathrooms_count", value: 3 }}
            setFilter={setFilter}
          />
          <Option
            openFilter={openFilter}
            text="4"
            field={{ field: "bathrooms_count", value: 4 }}
            setFilter={setFilter}
          />
        </div>
      </li>
      <li className="flex flex-col">
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          Surface
        </h3>
        <div className="justify-self-center my-auto">
          <RangeInput
            siffix="m"
            setFilter={setFilter}
            name="surface"
            max={500}
          />
        </div>
      </li>
    </ul>
  );
}

export default function Types({ openFilter, setOpenFilter, currentScene }) {
  const { typesMenuRef, sceneControls } = useContext(MenusContext);
  const [filter, setFilter] = useState({});

  const handleClick = () => {
    setFilter({});
    setOpenFilter(false);
    typesMenuRef.current.classList.add("types-hide");

    const currentSvg = sceneRegistry.svgs[`svg-${currentScene + 1}`];

    if (currentSvg) {
      currentSvg.classList.add("hidden");
    }

    if (sceneControls?.current)
      sceneControls.current.classList.remove("hide-controls");
  };

  const handleHide = () => {
    typesMenuRef.current.classList.toggle("types-close");
  };
  return (
    <div ref={typesMenuRef} className="types-hide group pointer-events-auto">
      <div
        className={`border will-change-[opacity_transform] border-light-blue/50 2xl:w-[75%] lg:w-[95%] mobile-view:w-[unset] max-md:max-w-[95%] max-w-full fixed lg:bottom-7 mobile-view:bottom-0.5 bottom-0.5 landscape:left-1/2 left-2 radial-bg backdrop-blur-[2px]  shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),0_0_48.4px_0_rgba(255,255,255,0.25)_inset] transition-[transform_opacity] duration-300 ease-in-out landscape:[transform:translate(-50%,0)] types-menu select-none`}
      >
        <button
          onClick={handleClick}
          className="absolute lg:top-2 lg:right-2 mobile-view:top-1 top-1 mobile-view:right-2 right-2 transition-transform hover:scale-90 hover:rotate-180 duration-300 ease-in-out cursor-pointer z-40"
        >
          <svg
            className="size-8 mobile-view:size-5 max-lg:size-5"
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 200 200"
            fill="none"
          >
            <path
              d="M113.268 100.003L150.378 62.8937C152.139 61.1356 153.129 58.7499 153.132 56.2614C153.134 53.7728 152.147 51.3854 150.389 49.6242C148.631 47.863 146.245 46.8723 143.757 46.8701C141.268 46.8679 138.881 47.8544 137.12 49.6125L100.01 86.7218L62.901 49.6125C61.1398 47.8513 58.7511 46.8618 56.2604 46.8618C53.7697 46.8618 51.381 47.8513 49.6198 49.6125C47.8586 51.3737 46.8691 53.7624 46.8691 56.2531C46.8691 58.7438 47.8586 61.1325 49.6198 62.8937L86.7292 100.003L49.6198 137.112C47.8586 138.874 46.8691 141.262 46.8691 143.753C46.8691 146.244 47.8586 148.632 49.6198 150.394C51.381 152.155 53.7697 153.144 56.2604 153.144C58.7511 153.144 61.1398 152.155 62.901 150.394L100.01 113.284L137.12 150.394C138.881 152.155 141.27 153.144 143.76 153.144C146.251 153.144 148.64 152.155 150.401 150.394C152.162 148.632 153.152 146.244 153.152 143.753C153.152 141.262 152.162 138.874 150.401 137.112L113.268 100.003Z"
              fill="white"
            />
          </svg>
        </button>

        <div className="overflow-auto lg:py-6 mobile-view:py-2 py-2 lg:px-8 mobile-view:px-3.5 px-3.5">
          <Options
            filter={filter}
            setFilter={setFilter}
            openFilter={openFilter}
            currentScene={currentScene}
          />
        </div>
      </div>

      <button
        onClick={handleHide}
        className="absolute left-1/2 -translate-x-1/2 lg:bottom-4 mobile-view:bottom-0.5 bottom-0.5 mx-auto w-fit lg:px-5 mobile-view:px-2 lg:py-4 mobile-view:py-2 p-2 bg-dark-blue lg:rounded-2xl mobile-view:rounded-xl rounded-xl cursor-pointer group-[&.types-hide]:opacity-0 transition-opacity duration-150 group-[&.types-hide]:pointer-events-none z-50"
      >
        <svg
          className="hidden group-[&.types-close]:block max-lg:size-3.5 mobile-view:size-3.5 max-md:size-3"
          width="22"
          height="16"
          viewBox="0 0 22 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.26387 8.71318C1.12769 8.49754 1.05959 8.38972 1.02147 8.22342C0.992842 8.0985 0.992842 7.9015 1.02147 7.77658C1.05959 7.61028 1.12769 7.50246 1.26387 7.28682C2.38928 5.50484 5.73915 1 10.8442 1C15.9492 1 19.299 5.50484 20.4244 7.28682C20.5606 7.50246 20.6287 7.61028 20.6668 7.77658C20.6955 7.9015 20.6955 8.0985 20.6668 8.22342C20.6287 8.38972 20.5606 8.49754 20.4244 8.71318C19.299 10.4952 15.9492 15 10.8442 15C5.73915 15 2.38928 10.4952 1.26387 8.71318Z"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M10.8442 11C12.501 11 13.8442 9.65685 13.8442 8C13.8442 6.34315 12.501 5 10.8442 5C9.1873 5 7.84415 6.34315 7.84415 8C7.84415 9.65685 9.1873 11 10.8442 11Z"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>

        <svg
          className="group-[&.types-close]:hidden max-lg:size-3.5 mobile-view:size-3.5 max-md:size-3"
          width="22"
          height="20"
          viewBox="0 0 22 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.58669 3.09232C9.99311 3.03223 10.4124 3 10.8442 3C15.9492 3 19.299 7.50484 20.4244 9.28682C20.5607 9.5025 20.6288 9.61034 20.6669 9.77667C20.6955 9.90159 20.6955 10.0987 20.6668 10.2236C20.6287 10.3899 20.5601 10.4985 20.4229 10.7156C20.1231 11.1901 19.6659 11.8571 19.0602 12.5805M5.56807 4.71504C3.406 6.1817 1.9382 8.21938 1.26486 9.28528C1.12803 9.50187 1.05962 9.61016 1.02149 9.77648C0.992847 9.9014 0.992836 10.0984 1.02146 10.2234C1.05958 10.3897 1.12768 10.4975 1.26388 10.7132C2.38929 12.4952 5.73916 17 10.8442 17C12.9026 17 14.6756 16.2676 16.1326 15.2766M1.84417 1L19.8442 19M8.72285 7.87868C8.17995 8.42157 7.84417 9.17157 7.84417 10C7.84417 11.6569 9.18731 13 10.8442 13C11.6726 13 12.4226 12.6642 12.9655 12.1213"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
