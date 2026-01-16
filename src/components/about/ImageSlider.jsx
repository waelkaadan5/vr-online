import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const images = [
  "/imgs/info/B1.webp",
  "/imgs/info/C1.webp",
  "/imgs/info/D.webp",
  "/imgs/info/F1.webp",
  "/imgs/info/front day.webp",
  "/imgs/info/Human right day.webp",
  "/imgs/info/road 2 day.webp",
];

export default function ImageSlider() {
  return (
    <div className="xs:rounded-[3rem] xl:pl-8 xs:pl-4">
      <Swiper
        modules={[Navigation]}
        navigation={{ enabled: true }}
        loop
        className="xs:rounded-[3rem] w-full! h-full! overflow-hidden"
      >
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <img
              width={200}
              height={200}
              src={src}
              alt={`image ${i}`}
              className="object-center w-full h-full object-cover xs:rounded-[3rem]"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
