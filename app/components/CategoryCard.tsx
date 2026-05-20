import React from 'react'
import Corousel from "./Corousel"
import { SwiperSlide } from 'swiper/react';
import Image from 'next/image';
type CategoryCarousel = {
    category: string;
    collections: { images: string[] }[];
};
type CategoryDataCarousel = {
    categoryData: CategoryCarousel[];
};

const CategoryCard = ({ categoryData }: CategoryDataCarousel) => {
    return (
        <>
            {categoryData.map((data: CategoryCarousel, index: number) => (
                <div key={index}>
                    <h1 className='text-3xl font-bold px-10 py-20'>{data?.category}</h1>
                    <div>
                        <Corousel>
                            {data.collections.map((col, index) => (
                                <SwiperSlide key={index} >
                                    <div className='grid grid-cols-5 h-full gap-2'>
                                        {col.images.map((src, i) => (
                                            <div key={i} className='relative h-100'>
                                                <Image
                                                    src={src}
                                                    fill
                                                    alt="Picture of the author"
                                                    className='h-full w-full object-cover object-top z-0'
                                                />
                                                <div className='relative z-11 bg-white m-2 top-1/1 -translate-y-8/7 grid place-items-center '>
                                                    <p className='border-b border-b-amber-600 w-full text-center text-xl py-2 '>RARE RABIT</p>
                                                    <div className='w-full text-center text-xl py-2 '>
                                                        <p className='font-semibold'>Little Fashion</p>
                                                        <p className='font-bold'>Min. 50% Off</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Corousel>
                    </div>
                </div>
            ))}
        </>
    )
}

export default CategoryCard