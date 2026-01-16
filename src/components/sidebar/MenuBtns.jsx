import FullScreenBtn from "./FullScreenBtn";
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
      <FullScreenBtn />
    </ul>
  );
}
