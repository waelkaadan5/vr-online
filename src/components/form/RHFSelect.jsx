import CustomSelectWithSearch from "./CustomSelectWithSearch";

import { Controller } from "react-hook-form";

export default function RHFSelect({
  name,
  control,
  rules,
  options,
  label,
  disabled,
  placeholderSearch,
}) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div>
          <CustomSelectWithSearch
            className="block"
            btnClassName="lg:text-lg mobile-view:text-sm text-black"
            itemClassName="lg:text-lg mobile-view:text-sm text-black"
            label={label}
            options={options}
            value={field.value}
            onChange={field.onChange}
            disabled={disabled}
            placeholderSearch={placeholderSearch}
          />

          {fieldState.error && (
            <p className="mt-1 text-sm text-red-500">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}
