"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import OurShape from "@/app/(site)/components/OurShape";
import Link from "next/link";
import React from "react";
import { FaGreaterThan } from "react-icons/fa6";
import teamData from "../../../../jsonData/TeamData.json";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import quote from "../../../../public/images/quote.png";

export default function Team() {
  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-6xl text-white md:text-8xl font-semibold">Our Team</h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <span className="text-gray-100 text-2xl">Team</span>
          </div>
        </div>
      </div>

      <div className="mt-30 px-4 md:px-8">
        <OurShape 
          heading={"Our Best team"}
          span={"Experts Our interior"}
          de={"Meet the"}
          sc={"Designers"}
        />
      </div>

      <div className="mt-30 px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {teamData.map((item, index) => (
          <div
            key={index}
            className={`expertiseCard group overflow-hidden relative cursor-pointer ${
              index === 1 || index === 4 ? "mt-10" : ""
            }`}
          >
            <div className="w-full rounded-md h-[500px] overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                width={300}
                height={500}
                className="w-full h-full object-cover rounded-md"
              />
            </div>
            <div className="w-full absolute transition-all duration-500 -bottom-40 group-hover:bottom-10 p-2.5">
              <h2 className="mb-2 text-2xl md:text-4xl text-white font-bold">
                {item.name}
              </h2>
              <span className="text-white font-medium text-xl">
                {item.role}
              </span>
              <div className="w-full mt-5 flex items-center gap-2">
                <div className="text-white transition-all duration-500 hover:bg-white hover:text-black w-10 h-10 rounded-full border border-white flex items-center justify-center">
                  <FaFacebookF className="text-2xl" />
                </div>
                <div className="text-white transition-all duration-500 hover:bg-white hover:text-black w-10 h-10 rounded-full border border-white flex items-center justify-center">
                  <BsTwitterX className="text-2xl" />
                </div>
                <div className="text-white transition-all duration-500 hover:bg-white hover:text-black w-10 h-10 rounded-full border border-white flex items-center justify-center">
                  <FaInstagram className="text-2xl" />
                </div>
                <div className="text-white transition-all duration-500 hover:bg-white hover:text-black w-10 h-10 rounded-full border border-white flex items-center justify-center">
                  <FaLinkedinIn className="text-2xl" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='pt-5 my-20 w-full h-screen bg-[url("/images/Team-bg.png")] bg-cover bg-center bg-no-repeat'>
        <div>
          <Image
            src={quote}
            alt="auote-icon"
            width={150}
            height={150}
            className="mx-auto"
          />
        </div>
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          speed={2000}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
          {teamData.slice(0, 3).map((item, index) => (
            <SwiperSlide key={index}>
              <div className="mt-8 h-full px-4 md:px-8 flex flex-col justify-center items-center gap-8">
                <p className="lg:max-w-[670px] text-center text-base md:text-2xl font-semibold">
                  {item.message}
                </p>
                <div className="flex items-center gap-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={150}
                    height={200}
                    className=" rounded-md object-cover w-[150px] h-[200px]"
                  />
                  <div className="flex flex-col gap-2">
                    <h2 className="text-2xl md:text-4xl font-semibold font-golosText">
                      {item.name}
                    </h2>
                    <span className="text-base md:text-2xl font-medium">
                      {item.role}
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
