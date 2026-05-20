import React from 'react'
import { Swiper } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type CarouselProps = {
  children: React.ReactNode;
};


const Corousel = ({children }: CarouselProps) => {
    return (
        <div className='carousel-wrapper'>
            <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 3000 }}
                pagination={{ clickable: true }}
                loop
                className='max-h-[58vh]'
            >
                {children}
            </Swiper>
        </div>
    )
}

export default Corousel