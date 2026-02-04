import FullScreenBtn from "../global/FullScreenBtn";
import InfoBtn from "./InfoBtn";
import MapBtn from "./MapBtn";
import ViewBtn from "./ViewBtn";

export default function MenuBtns({ ref }) {
  return (
    <ul
      ref={ref}
      className="absolute top-0 scale-20 max-lg:-left-8 mobile-view:-left-8 opacity-2 transition-all duration-500 pointer-events-none origin-center size-16"
    >
      <ViewBtn />
      <InfoBtn />
      <MapBtn />

      <li className="absolute lg:translate-x-24 lg:translate-y-32 mobile-view:translate-x-20 mobile-view:translate-y-20 translate-x-20 translate-y-20">
        <FullScreenBtn inSideMenu={true} />
      </li>
    </ul>
  );
}
