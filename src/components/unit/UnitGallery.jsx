import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const images = [
  "/imgs/units/gallery/A.webp",
  "/imgs/units/gallery/B.webp",
  "/imgs/units/gallery/D.webp",
  "/imgs/units/gallery/E.webp",
  "/imgs/units/gallery/F.webp",
];

export default function UnitGallery({ closeHandler }) {
  return (
    <div className="fixed z-300 bg-black/70 inset-0 w-screen h-screen h-svh">
      <div className="radial-bg backdrop-blur-[2px] shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_47px_32px_-16px_rgba(0,0,0,0.15),0_0_48.4px_0_rgba(255,255,255,0.25)_inset] absolute  lg:top-[45%] top-1/2 left-1/2 -translate-1/2 lg:p-8 mobile-view:p-5 p-5 lg:w-250 mobile-view:w-110 md:w-110 w-100 aspect-video rounded-2xl select-none">
        <button
          onClick={closeHandler}
          className="absolute lg:top-2 mobile-view:top-1 top-1 lg:right-2 mobile-view:right-1 right-1 transition-transform hover:scale-90 hover:rotate-180 duration-300 ease-in-out cursor-pointer z-40"
        >
          <svg
            className="max-lg:size-6 mobile-view:size-6"
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 200 200"
            fill="none"
          >
            <path
              d="M113.268 100.003L150.378 62.8937C152.139 61.1356 153.129 58.7499 153.132 56.2614C153.134 53.7728 152.147 51.3854 150.389 49.6242C148.631 47.863 146.245 46.8723 143.757 46.8701C141.268 46.8679 138.881 47.8544 137.12 49.6125L100.01 86.7218L62.901 49.6125C61.1398 47.8513 58.7511 46.8618 56.2604 46.8618C53.7697 46.8618 51.381 47.8513 49.6198 49.6125C47.8586 51.3737 46.8691 53.7624 46.8691 56.2531C46.8691 58.7438 47.8586 61.1325 49.6198 62.8937L86.7292 100.003L49.6198 137.112C47.8586 138.874 46.8691 141.262 46.8691 143.753C46.8691 146.244 47.8586 148.632 49.6198 150.394C51.381 152.155 53.7697 153.144 56.2604 153.144C58.7511 153.144 61.1398 152.155 62.901 150.394L100.01 113.284L137.12 150.394C138.881 152.155 141.27 153.144 143.76 153.144C146.251 153.144 148.64 152.155 150.401 150.394C152.162 148.632 153.152 146.244 153.152 143.753C153.152 141.262 152.162 138.874 150.401 137.112L113.268 100.003Z"
              fill="white"
            />
          </svg>
        </button>
        <Swiper
          watchSlidesProgress={false}
          modules={[Navigation]}
          navigation={{ enabled: true }}
          loop
          className="w-full h-full absolute overflow-hidden rounded-2xl"
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <img
                width={200}
                height={200}
                src={src}
                alt={`image ${i}`}
                className="object-center w-full h-full object-cover rounded-2xl"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
