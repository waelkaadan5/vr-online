import Option from "./Option";
import RangeInput from "../global/RangeInput";

import { useEffect, useRef } from "react";
import { useUnits } from "../../hooks/useUnits";

export default function Options({
  className,
  filter,
  setFilter,
  currentScene,
  isFilterOpen,
  isFavoriteOpen,
  t,
  i18n,
}) {
  const unitsPaths = useRef([]);
  const filteredUnits = useRef([]);

  const isAr = i18n.language == "ar";

  const { data } = useUnits("durar");
  const units = data?.units?.filter((u) => u.id <= 29);

  useEffect(() => {
    if (!isFilterOpen) return;

    unitsPaths.current = Array.from(
      document.getElementById(`units-${currentScene + 1}`)?.children || [],
    );

    if (unitsPaths?.current.length < 1) return;

    if (units?.length > 0) {
      units.forEach((u) => {
        const unitPath = unitsPaths.current.find((path) => path.id == u.id);
        if (!unitPath) return;
        if (u.available) {
          unitPath.classList.add("available-unit");
          unitPath.classList.remove("sold-unit");
          unitPath.dataset.name = u.unit_no;
        } else {
          unitPath.classList.add("sold-unit");
          unitPath.classList.remove("available-unit");
        }
      });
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
        }),
      );
      colorizeUnit();
    }
  }, [filter, units, currentScene, isFilterOpen]);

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
    <ul
      className={`grid lg:grid-cols-1 lg:px-6 mobile-view:px-3.5 px-3.5 lg:gap-6 mobile-view:gap-3 gap-3 text-white xl:text-base mobile-view:text-[0.65rem] w-full min-w-max overflow-x-auto overflow-y-clip lg:pb-1 text-[0.65rem] ${className}`}
    >
      <li>
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          {t("types")}
        </h3>
        <div className="grid landscape:grid-cols-[repeat(3,minmax(max-content,1fr))] grid-cols-2 lg:gap-y-3 gap-y-1.5 lg:gap-x-2 mobile-view:gap-y-1.5 mobile-view:gap-x-1 gap-x-1">
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="A"
            field={{ field: "type", value: 0 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="B"
            field={{ field: "type", value: 1 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="C"
            field={{ field: "type", value: 2 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="D"
            field={{ field: "type", value: 3 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="E"
            field={{ field: "type", value: 4 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="F"
            field={{ field: "type", value: 5 }}
            setFilter={setFilter}
          />
        </div>
      </li>
      <li className="flex flex-col">
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          {t("price")}
        </h3>
        <div className={`justify-self-center my-auto`}>
          <RangeInput
            valueClassName={isAr ? "[direction:rtl]" : ""}
            siffix={t("SAR")}
            setFilter={setFilter}
            name="price"
            max={1000000}
          />
        </div>
      </li>
      <li>
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          {t("bedrooms")}
        </h3>
        <div className="grid landscape:grid-cols-[repeat(3,minmax(max-content,1fr))] grid-cols-2 lg:gap-y-3 gap-y-1.5 lg:gap-x-2 mobile-view:gap-y-1.5 mobile-view:gap-x-1 gap-x-1">
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="1"
            field={{ field: "bedrooms_count", value: 1 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="2"
            field={{ field: "bedrooms_count", value: 2 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="3"
            field={{ field: "bedrooms_count", value: 3 }}
            setFilter={setFilter}
          />
        </div>
      </li>
      <li>
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          {t("bathrooms")}
        </h3>
        <div className="grid landscape:grid-cols-[repeat(3,minmax(max-content,1fr))] grid-cols-2 lg:gap-y-3 gap-y-1.5 lg:gap-x-2 mobile-view:gap-y-1.5 mobile-view:gap-x-1 gap-x-1">
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="1"
            field={{ field: "bathrooms_count", value: 1 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="2"
            field={{ field: "bathrooms_count", value: 2 }}
            setFilter={setFilter}
          />
          <Option
            isFavoriteOpen={isFavoriteOpen}
            isFilterOpen={isFilterOpen}
            text="3"
            field={{ field: "bathrooms_count", value: 3 }}
            setFilter={setFilter}
          />
        </div>
      </li>
      <li className="flex flex-col">
        <h3 className="text-center lg:mb-5 mobile-view:mb-1.5 mb-1.5">
          {t("surface")}
        </h3>
        <div className="justify-self-center my-auto">
          <RangeInput
            siffix={t("m")}
            setFilter={setFilter}
            name="surface"
            max={500}
          />
        </div>
      </li>
    </ul>
  );
}
