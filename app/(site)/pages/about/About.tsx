"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import Link from "next/link";
import React, { useState } from "react";
import { FaGreaterThan } from "react-icons/fa6";

import imageOne from "../../../../public/images/About-4.jpg";
import imageTwo from "../../../../public/images/About-2.jpg";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";
import OurShape from "@/app/(site)/components/OurShape";

import historyData from "../../../../jsonData/HistoryData.json";
import awardsData from "../../../../jsonData/AwardsData.json";

export default function About() {
  const [showIndex, setShowIndex] = useState(0);
  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-6xl text-white md:text-8xl font-semibold">About Us</h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <span className="text-gray-100 text-2xl">About Us</span>
          </div>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8 flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:max-w-[70%]">
          <div className="flex flex-col gap-5">
            <h2 className="text-xl text-black font-medium relative w-fit border border-gray-400 rounded-full px-6 before:absolute before:w-3 before:h-3 before:bg-prim before:rounded-full before:left-1 before:top-[50%] before:translate-y-[-50%]">
              Trusted Design Partner
            </h2>
            <p className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl lg:max-w-[620px] font-semibold">
              We Shape{" "}
              <span className="text-prim">
                Interior Designs, Crafting Timeless
              </span>{" "}
              And Inspiring Spaces
            </p>
          </div>

          <div className="mt-10 flex flex-col md:flex-row justify-between gap-8">
            <div className="flex flex-col gap-1">
              <span className="text-9xl font-bold text-prim">26</span>
              <h3 className="text-2xl font-semibold font-golosText">
                Years of experience
              </h3>
            </div>
            <Image
              src={imageOne}
              alt="about-image"
              width={400}
              height={500}
              className="rounded-md w-full md:w-[400px]"
            />
          </div>
        </div>

        <div className="w-full lg:max-w-[30%] flex flex-col gap-8">
          <Image
            src={imageTwo}
            alt="about-image"
            width={300}
            height={600}
            className="w-full h-[600px] object-cover rounded-md"
          />
          <p className="text-base font-medium text-gray-400">
            We believe that every space has the power to inspire, and that great
            design brings that inspiration to life. Our mission is to craft
            environments that stir creativity, evoke emotion, and reflect the
            essence of those who inhabit them.
          </p>
          <button className="cursor-pointer group w-fit px-4 py-2 flex items-center justify-center gap-2 text-black rounded-full border border-gray-600 bg-tranparent transition-all duration-500 hover:bg-prim hover:text-white hover:border-prim">
            Learn More
            <FaArrowRight className="text-black transition-all duration-500 group-hover:text-white" />
          </button>
        </div>
      </div>

      <div className="mt-20">
        <video loop muted autoPlay>
          <source src="/images/Video-bg.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="mt-30 px-4 md:px-8">
        <OurShape 
          heading={"our History"}
          span={"Is Full Of Interesting"}
          de={"Our History"}
          sc={"Stages And Events."}
        />
      </div>

      <div className="mt-20 px-4 md:px-8">
        <Swiper
          className=""
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={10}
          speed={2000}
          breakpoints={{
            1280: { slidesPerView: 4 },
            991: { slidesPerView: 3 },
            768: { slidesPerView: 2 },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
          {historyData.map((item, index) => (
            <SwiperSlide key={index} className="">
              <div className='relative after:absolute after:content-[""] after:w-full after:h-px after:bg-gray-400 after:bottom-[-31px] after:left-4 before:absolute before:content-[""] before:w-5 before:h-5 before:rounded-full before:bg-prim before:-bottom-10 before:left-0'>
                <Image
                  src={item.image}
                  alt={item.image}
                  width={250}
                  height={200}
                  className="W-[250px] h-[200px] object-cover rounded-md"
                />
              </div>

              <div className="mt-14">
                <span className="text-4xl font-semibold">{item.year}</span>
                <p className="mt-5 text-gray-400 font-medium text-base">
                  {item.text}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="mt-30 px-4 md:px-8">
        <OurShape 
          heading={"Award & achievement"}
          span={"Speaks Our Industry"}
          de={"Design That"}
          sc={"Awards"}
        />
      </div>

      <div className="mt-30 mb-20 px-4 md:px-8">
        <div
          className="flex flex-col lg:flex-row items-center gap-8"
          onMouseMove={() => {
            if (showIndex === null) setShowIndex(0);
          }}
          onMouseLeave={() => setShowIndex(0)}
        >
          <div className="w-full lg:max-w-[30%] overflow-hidden rounded-md">
            <div className="relative h-[400px] w-full">
              {awardsData.map((item, index) => (
                <Image
                  key={index}
                  src={item.image}
                  alt={item.title}
                  width={300}
                  height={400}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                    showIndex === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="w-full lg:max-w-[70%]">
            {awardsData.map((item, index) => (
              <div
                onMouseMove={() => setShowIndex(index)}
                key={index}
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b pb-4 border-gray-600 mb-5"
              >
                <div className="flex items-center gap-4">
                  <span className="text-base md:text-4xl font-medium text-gray-400">
                    {item.year}
                  </span>
                  <h4 className="cursor-pointer text-[14px] md:text-2xl font-semibold font-golosText transition-all duration-500 hover:text-prim">
                    {item.title}
                  </h4>
                </div>
                <span className="text-base font-normal text-gray-400">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
