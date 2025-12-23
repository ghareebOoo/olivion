"use client"

import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import Image from 'next/image'

import imageOne from "../../../public/images/testimonial-img.jpg";
import imageTwo from "../../../public/images/team-1.jpg";
import imageThree from "../../../public/images/team-2.jpg";
import { FaStar } from "react-icons/fa";



export default function Testimonial() {
  return (
    <div className='mt-20 bg-gray-200 py-20 lg:py-0'>
        <div className='flex items-center gap-5'>
            <div className="hidden lg:block w-full lg:max-w-[40%]">
                <Image  src={imageOne} alt='testimonial-image' width={500} height={500} className='w-full'/>
            </div>
            <div className="w-full lg:max-w-[60%] px-4 md:px-8">
                <div>
                    <h2 className="text-xl text-black font-medium relative w-fit border border-gray-400 rounded-full px-6 before:absolute before:w-3 before:h-3 before:bg-prim before:rounded-full before:left-1 before:top-[50%] before:translate-y-[-50%]">Our clients say</h2>
                    <p className='lg:max-w-[620px] mt-5 text-black text-4xl sm:text-5xl md:text-6xl font-bold font-golosText md:max-w-[590px]'>Here’s What <span className='text-prim'>warm words our clients</span> Say</p>
                </div>
                <div className='mt-8 w-full flex flex-col md:flex-row items-start md:items-center gap-4'>
                    <span className='text-8xl font-bold font-golosText'>4.80</span>
                    <div className='flex flex-row md:flex-col items-center md:items-start gap-1'>
                        <div className='px-4 py-2 rounded-full bg-prim flex items-center gap-1'>
                            <FaStar className='text-xl text-white'/>
                            <FaStar className='text-xl text-white'/>
                            <FaStar className='text-xl text-white'/>
                            <FaStar className='text-xl text-white'/>
                            <FaStar className='text-xl text-white'/>
                        </div>
                        <h3 className='text-base font-normal'>2,688 reviews</h3>
                    </div>
                    <p className='text-base font-semibold'>From concept to reality, the team turned my vision into a stunning, livable space. I couldn’t be happier with this!</p>
                </div>
            </div>
        </div>

        <div className='w-full lg:h-[250px] bg-gray-200 relative'>
            
        <div className='mt-8 lg:absolute lg:right-0 w-full lg:max-w-[50%] px-4 md:px-8'>
            <Swiper slidesPerView={1} modules={[Autoplay]} 
            loop={true}
            speed={2000}
            spaceBetween={30}
            autoplay={{
              delay: 3000 ,
              disableOnInteraction: true,
            }}
            >
                <SwiperSlide>
                    <p className='max-w-[500px] text-xl'>A wonderful experience! Thay knew what they were doing and were incredibly knowledgeable throughout the process.</p>
                    <div className="flex items-center gap-2 mt-6">
                        <Image src={imageTwo} alt={"teamOne"} className="rounded-full w-[70px] h-[70px] object-cover"/>
                        <div className="flex flex-col">
                            <h4 className="GolosText text-2xl font-semibold">Olivia Peterson</h4>
                            <span className="font-semibold text-gray-600">Co-founder</span>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <p className='max-w-[500px] text-xl'>I absolutely love my the new modern living room! The clean lines, a nutural tones, and minimalist interior create a such calming & stylish atmosphere. Highly recommend their modern interior design services!</p>
                    <div className="flex items-center gap-2 mt-6">
                        <Image src={imageThree} alt={"teamTwo"} className="rounded-full w-[70px] h-[70px] object-cover"/>
                        <div className="flex flex-col">
                            <h4 className="GolosText text-2xl font-semibold">Morgan Dufresne</h4>
                            <span className="font-semibold text-gray-600">Company owner</span>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
        </div>
    </div>
  )
}
