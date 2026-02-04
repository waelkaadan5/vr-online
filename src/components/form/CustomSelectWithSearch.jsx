import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { Fragment, useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Virtuoso } from "react-virtuoso";

const OptionRow = ({ option, itemClassName }) => {
  return (
    <ListboxOption
      value={option.value}
      className={({ active }) =>
        `px-3 py-3.5 mobile-view:py-2 cursor-pointer select-none truncate ${
          itemClassName || ""
        } ${
          active
            ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-white"
            : "text-white"
        }`
      }
    >
      {option.label}
    </ListboxOption>
  );
};

export default function CustomSelectWithSearch({
  label,
  options = [],
  value,
  onChange,
  setState,
  isAr,
  className = "",
  btnClassName = "",
  itemClassName = "",
  arrowClassName = "",
  disabled = false,
}) {
  const [selected, setSelected] = useState(
    options.find((opt) => opt.value === value) || null,
  );
  const [query, setQuery] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    setSelected(options.find((opt) => opt.value === value) || null);
  }, [value, options]);

  const filteredOptions = useMemo(() => {
    if (!query) return options;
    return options.filter((opt) =>
      opt.label.toLowerCase().includes(query.toLowerCase()),
    );
  }, [options, query]);

  const handleChange = (val) => {
    const opt = options.find((o) => o.value === val);
    setSelected(opt);
    setState?.(opt.value);
    onChange?.(val);
    setQuery("");
  };

  return (
    <div className={`relative ${className}`}>
      <Listbox
        value={selected?.value}
        onChange={handleChange}
        disabled={disabled}
      >
        {({ open }) => (
          <>
            <ListboxButton
              className={`w-full  form-input text-left text-white  ${btnClassName} ${
                disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <span
                className={`block ${isAr ? "[direction:rtl] text-right" : ""} truncate capitalize`}
              >
                {selected?.label && selected?.label !== "none"
                  ? selected?.label
                  : label}
              </span>
              <motion.svg
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className={`absolute ${isAr ? "left-3.5" : "right-3.5"} top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none ${arrowClassName}`}
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="8"
                viewBox="0 0 12 8"
                fill="#D0D5DD"
              >
                <path d="M6 4.59999L10.6 -6.19888e-06L12 1.39999L6 7.39999L0 1.39999L1.4 -6.19888e-06L6 4.59999Z" />
              </motion.svg>
            </ListboxButton>

            <AnimatePresence>
              {open && (
                <ListboxOptions static as={Fragment}>
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.3 }}
                    className="absolute mt-1 w-full border border-light-blue dark:border-none rounded-md bg-dark-blue shadow-lg z-50 overflow-hidden"
                  >
                    <div className="p-2.5 mobile-view:p-2">
                      <input
                        type="text"
                        className="w-full px-2 py-2 mobile-view:py-1.5 text-xl mobile-view:text-sm border rounded focus:outline-none text-white border-slate-500"
                        placeholder="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>

                    {filteredOptions.length > 0 ? (
                      <Virtuoso
                        ref={listRef}
                        style={{ height: 256 }}
                        totalCount={filteredOptions.length}
                        itemContent={(index) => (
                          <OptionRow
                            key={filteredOptions[index].value}
                            option={filteredOptions[index]}
                            itemClassName={itemClassName}
                          />
                        )}
                      />
                    ) : (
                      <div className="px-3 py-4 text-white text-cente text-sm">
                        No results found
                      </div>
                    )}
                  </motion.div>
                </ListboxOptions>
              )}
            </AnimatePresence>
          </>
        )}
      </Listbox>
    </div>
  );
}
