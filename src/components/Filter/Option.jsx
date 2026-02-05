import { useEffect, useState } from "react";

export default function Option({
  text,
  field,
  isFilterOpen,
  setFilter,
  isFavoriteOpen,
}) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (isFavoriteOpen || isFilterOpen) return;
    setIsActive(false);
  }, [isFilterOpen, isFavoriteOpen]);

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
