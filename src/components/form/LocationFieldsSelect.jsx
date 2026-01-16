import RHFSelect from "./RHFSelect";

import { useFormContext, useWatch } from "react-hook-form";
import { Country, State, City } from "country-state-city";
import { useMemo, useEffect } from "react";
import { mapToOptions } from "../../utils/mapToOptions";

export default function LocationFieldsSelect() {
  const { control, setValue } = useFormContext();

  const countryName = useWatch({ control, name: "country" });

  const countryOptions = useMemo(
    () => mapToOptions(Country.getAllCountries()),
    []
  );

  const selectedCountry = useMemo(
    () => Country.getAllCountries().find((c) => c.name === countryName),
    [countryName]
  );

  const stateOptions = useMemo(
    () =>
      selectedCountry
        ? mapToOptions(State.getStatesOfCountry(selectedCountry.isoCode))
        : [],
    [selectedCountry]
  );

  useEffect(() => {
    setValue("city", "");
  }, [countryName]);

  return (
    <>
      <label className="block space-y-0.5">
        <span className="block mobile-view:text-xs">Country</span>
        <RHFSelect
          name="country"
          control={control}
          label="Select County"
          options={countryOptions}
          rules={{ required: "Country is required" }}
          placeholderSearch="Search"
        />
      </label>
      <label className="block space-y-0.5">
        <span className="block mobile-view:text-xs">City</span>
        <RHFSelect
          name="city"
          control={control}
          label="Select City"
          options={stateOptions}
          disabled={!countryName}
          rules={{ required: "City is required" }}
          placeholderSearch="Search"
        />
      </label>
    </>
  );
}
