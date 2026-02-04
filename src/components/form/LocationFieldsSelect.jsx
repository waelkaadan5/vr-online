import RHFSelect from "./RHFSelect";

import { useFormContext, useWatch } from "react-hook-form";
import { Country, State, City } from "country-state-city";
import { useMemo, useEffect } from "react";
import { mapToOptions } from "../../utils/mapToOptions";

export default function LocationFieldsSelect({ t, isAr }) {
  const { control, setValue } = useFormContext();

  const countryName = useWatch({ control, name: "country" });

  const countryOptions = useMemo(
    () => mapToOptions(Country.getAllCountries()),
    [],
  );

  const selectedCountry = useMemo(
    () => Country.getAllCountries().find((c) => c.name === countryName),
    [countryName],
  );

  const stateOptions = useMemo(
    () =>
      selectedCountry
        ? mapToOptions(State.getStatesOfCountry(selectedCountry.isoCode))
        : [],
    [selectedCountry],
  );

  useEffect(() => {
    setValue("city", "");
  }, [countryName]);

  return (
    <>
      <label className="block space-y-0.5">
        <span className="block mobile-view:text-xs">{t("country")}</span>
        <RHFSelect
          isAr={isAr}
          name="country"
          control={control}
          label={t("select-country")}
          options={countryOptions}
          rules={{ required: t("country-required") }}
          placeholderSearch="Search"
        />
      </label>
      <label className="block space-y-0.5">
        <span className="block mobile-view:text-xs">{t("city")}</span>
        <RHFSelect
          name="city"
          control={control}
          isAr={isAr}
          label={t("select-city")}
          options={stateOptions}
          disabled={!countryName}
          rules={{ required: t("city-required") }}
          placeholderSearch="Search"
        />
      </label>
    </>
  );
}
