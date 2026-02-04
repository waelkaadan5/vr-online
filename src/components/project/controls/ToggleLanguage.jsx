import CircleIcon from "../../global/CircleIcon";

import { useTranslation } from "react-i18next";

export default function ToggleLanguage({ className = "" }) {
  const { i18n } = useTranslation();

  const handleChangeLang = (e) => {
    e.stopPropagation();
    i18n.language === "en"
      ? i18n.changeLanguage("ar")
      : i18n.changeLanguage("en");
  };

  return (
    <button id="lang-btn" className={className} onClick={handleChangeLang}>
      <CircleIcon className="size-14.5 ">
        <span className="text-white text-lg">
          {i18n.language == "ar" ? "EN" : "AR"}
        </span>
      </CircleIcon>
    </button>
  );
}
