import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Slider() {
    const slides = [
        " https://ei-ph.rdtcdn.com/videos/202408/02/455995071/original/(m=eag28f)(mh=OhdcMB2K11KRFCBG)0.jpg ",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRHxeSZI9wcEo04mnGxfPWGAxOc3OmSvXQ2g&s",
        " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxzLOvzUNNgxVvrWP9xJ3QPcm-gUCdCyYTdA&s",
    ];

    return (
        <div className="w-full max-w-6xl mx-auto rounded-xl overflow-hidden my-6">
            <Swiper loop={true} autoplay={{ delay: 3000 }}>
                {slides.map((img, i) => (
                    <SwiperSlide key={i}>
                        <img src={img} className="w-full h-[300px] object-cover" alt="" />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
