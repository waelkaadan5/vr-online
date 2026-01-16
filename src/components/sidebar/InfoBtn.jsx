import CircleIcon from "../global/CircleIcon";

import { useContext } from "react";
import { MenusContext } from "../../context/MenusProvider";

export default function InfoBtn() {
  const { aboutMenuRef, aboutOverlayRef, sideMenuRef } =
    useContext(MenusContext);

  const handleClick = () => {
    if (!aboutOverlayRef.current) return;
    aboutOverlayRef.current.classList.remove("about-overlay-hide");
    aboutMenuRef.current.classList.remove("about-menu-hide");
    sideMenuRef.current.classList.add("hide-opacity");
  };
  return (
    <li className="absolute lg:translate-x-32 lg:-translate-y-12 mobile-view:translate-x-30 mobile-view:-translate-y-8 translate-x-30 -translate-y-8">
      <button onClick={handleClick}>
        <CircleIcon className="size-14 flex flex-col gap-y-0.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8"
            height="8"
            viewBox="0 0 28 28"
            fill="none"
          >
            <path
              d="M13.9583 27.9167C21.6673 27.9167 27.9167 21.6673 27.9167 13.9583C27.9167 6.24936 21.6673 0 13.9583 0C6.24936 0 0 6.24936 0 13.9583C0 21.6673 6.24936 27.9167 13.9583 27.9167Z"
              fill="white"
            />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 40 56"
            fill="none"
          >
            <path
              d="M35.395 44.8062C35.3615 44.8174 32.2739 45.8447 29.5939 45.8447C28.1144 45.8447 27.5169 45.5377 27.3271 45.4037C26.3891 44.7504 24.6471 43.5277 27.6286 37.587L33.2119 26.4538C36.5229 19.8432 37.0142 13.4502 34.5799 8.44758C32.5922 4.355 28.7788 1.54658 23.8599 0.541584C22.0985 0.189397 20.3072 0.00802817 18.511 0C8.18744 0 1.23619 6.03 0.945861 6.28684C0.461117 6.71405 0.139574 7.29618 0.036062 7.93397C-0.0674502 8.57176 0.0534772 9.22571 0.378226 9.7843C0.702975 10.3429 1.21143 10.7715 1.8169 10.9972C2.42236 11.2228 3.08734 11.2314 3.69844 11.0215C3.72636 11.0103 6.81953 9.97741 9.49953 9.97741C10.9679 9.97741 11.5598 10.2845 11.744 10.4129C12.6876 11.0717 14.4352 12.3112 11.4593 18.2407L5.87594 29.3795C2.55944 35.9957 2.07369 42.3887 4.50803 47.3857C6.49569 51.4783 10.3035 54.2867 15.2336 55.2917C16.9868 55.6435 18.7846 55.8333 20.5601 55.8333C30.8893 55.8333 37.8461 49.8033 38.1364 49.5465C38.6216 49.1203 38.944 48.539 39.0487 47.9018C39.1533 47.2645 39.0339 46.6107 38.7105 46.0516C38.3872 45.4926 37.8801 45.0629 37.2756 44.8358C36.671 44.6088 36.0064 44.5983 35.395 44.8062Z"
              fill="white"
            />
          </svg>
        </CircleIcon>
      </button>
    </li>
  );
}
