"use client"

import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';

import partnerOne from "../../../public/images/partner1.svg"
import partnerTwo from "../../../public/images/partner2.svg"
import partnerThree from "../../../public/images/partner3.svg"
import partnerFour from "../../../public/images/partner4.svg"
import partnerFive from "../../../public/images/partner5.svg"
import partnerSix from "../../../public/images/partner6.svg"
import { useMemo } from 'react';
import Image from 'next/image';




export default function Partner() {

    const ourPartner = useMemo(()=>[
        {
            image: partnerOne
        },
        {
            image: partnerTwo
        },
        {
            image: partnerThree
        },
        {
            image: partnerFour
        },
        {
            image: partnerFive
        },
        {
            image: partnerSix
        }
],[])
  return (
    <div className='px-4 md:px-8 pt-20 pb-8'>
        <Swiper 
        spaceBetween={30}
        slidesPerView={1} breakpoints={{0:{slidesPerView: 2} ,624:{slidesPerView: 2}  , 768 :{slidesPerView: 3}  , 991:{slidesPerView: 4}  , 1280:{slidesPerView: 5} }} 
        modules={[Autoplay]}
        autoplay={{
            delay: 3000 ,
            disableOnInteraction: true,
        }}
        >
            {ourPartner.map((item , index)=>(
                <SwiperSlide  key={index}>
                    <Image  src={item.image} alt={item.image} width={180} height={100}/>
                </SwiperSlide>
            ))}
        </Swiper>
    </div>
  )
}
