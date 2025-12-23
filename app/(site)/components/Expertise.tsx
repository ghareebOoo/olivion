"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import expertiseData from "../../../jsonData/ExpertiseData.json";
import Image from "next/image";

import galleryOne from "../../../public/images/gallery-img3.jpg";
import galleryTwo from "../../../public/images/gallery-img4.jpg";
import galleryThree from "../../../public/images/gallery-img3.jpg";
import galleryFour from "../../../public/images/gallery-img9.jpg";

export default function Expertise() {
  return (
    <div className="pb-8 bg-[#241c18]">
      <div className="py-40 px-4 md:px-8">
        <div>
          <h2 className="text-xl text-white font-medium relative w-fit border border-gray-400 rounded-full px-6 before:absolute before:w-3 before:h-3 before:bg-prim before:rounded-full before:left-1 before:top-[50%] before:translate-y-[-50%]">
            Trusted Design Partner
          </h2>
          <p className="mt-5 text-white text-4xl sm:text-5xl md:text-6xl font-bold font-golosText md:max-w-[590px]">
            Curating the perfect{" "}
            <span className="text-prim">pieces to complete</span> your space
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {expertiseData.map((item, index) => (
            <div
              key={index}
              className="expertiseCard"
              style={{ marginTop: `${index * 30}px` }}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={200}
                height={150}
                className="w-full rounded-md object-cover"
              />
              <h3 className="border-b border-gray-700 pb-4 my-5 text-white text-xl font-semibold font-golosText">
                {item.title}
              </h3>
              <p className="text-base font-normal text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="expertiseSwiper mt-10 px-8">
          <Swiper
            slidesPerView={1}
            modules={[Autoplay]}
            loop={true}
            speed={2000}
            autoplay={{
              delay: 3000,
              disableOnInteraction: true,
            }}
          >
            <SwiperSlide>
              <div className="w-full">
                <Image
                  src={galleryOne}
                  alt={"galleryOne"}
                  width={500}
                  height={500}
                  className="w-full rounded-md"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="w-full">
                <Image
                  src={galleryTwo}
                  alt={"galleryTwo"}
                  width={500}
                  height={500}
                  className="w-full rounded-md"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="w-full">
                <Image
                  src={galleryThree}
                  alt={"galleryThree"}
                  width={500}
                  height={500}
                  className="w-full rounded-md"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="w-full">
                <Image
                  src={galleryFour}
                  alt={"galleryFour"}
                  width={500}
                  height={500}
                  className="w-full rounded-md"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
