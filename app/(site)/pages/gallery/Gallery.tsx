"use client";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import React, { useMemo, useState } from "react";
import { FaGreaterThan } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";

import galleryImg1 from "../../../../public/images/gallery-5.jpg";
import galleryImg2 from "../../../../public/images/gallery-img2.jpg";
import galleryImg3 from "../../../../public/images/gallery-img3.jpg";
import galleryImg4 from "../../../../public/images/gallery-img4.jpg";
import galleryImg5 from "../../../../public/images/gallery-img5.jpg";
import galleryImg6 from "../../../../public/images/gallery-img6.jpg";
import galleryImg7 from "../../../../public/images/gallery-img7.jpg";
import galleryImg8 from "../../../../public/images/gallery-img8.jpg";
import galleryImg9 from "../../../../public/images/gallery-img9.jpg";
import galleryImg10 from "../../../../public/images/gallery-img10.jpg";
import galleryImg11 from "../../../../public/images/gallery-img11.jpg";
import galleryImg12 from "../../../../public/images/gallery-img12.jpg";
import Image from "next/image";
import Newsletter from "@/app/(site)/components/Newsletter";

export default function Gallery() {
  const ourGallery = useMemo(
    () => [
      { image: galleryImg1 },
      { image: galleryImg2 },
      { image: galleryImg3 },
      { image: galleryImg4 },
      { image: galleryImg5 },
      { image: galleryImg6 },
      { image: galleryImg7 },
      { image: galleryImg8 },
      { image: galleryImg9 },
      { image: galleryImg10 },
      { image: galleryImg11 },
      { image: galleryImg12 },
    ],
    []
  );

  const [changeIndex, setChangeIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);

  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-6xl text-white md:text-8xl font-semibold">Gallery</h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <span className="text-gray-100 text-2xl">Gallery</span>
          </div>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8 flex flex-col gap-16">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:max-w-[50%] rounded-md cursor-pointer">
            <Image
              onClick={() => {
                setChangeIndex(0);
                setShowGallery(true);
              }}
              src={galleryImg1}
              alt="galleryImg1"
              width={500}
              height={500}
              className="w-full rounded-md h-full"
            />
          </div>
          <div className="w-full lg:max-w-[50%] grid grid-cols-1 md:grid-cols-2 gap-8">
            <Image
              onClick={() => {
                setChangeIndex(1);
                setShowGallery(true);
              }}
              src={galleryImg2}
              alt="galleryImg2"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(2);
                setShowGallery(true);
              }}
              src={galleryImg3}
              alt="galleryImg3"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(3);
                setShowGallery(true);
              }}
              src={galleryImg4}
              alt="galleryImg4"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(0);
                setShowGallery(true);
              }}
              src={galleryImg1}
              alt="galleryImg1"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row-reverse gap-8">
          <div className="w-full lg:max-w-[50%] rounded-md cursor-pointer">
            <Image
              onClick={() => {
                setChangeIndex(4);
                setShowGallery(true);
              }}
              src={galleryImg5}
              alt="galleryImg6"
              width={500}
              height={500}
              className="w-full rounded-md h-full"
            />
          </div>
          <div className="w-full lg:max-w-[50%] grid grid-cols-1 md:grid-cols-2 gap-8">
            <Image
              onClick={() => {
                setChangeIndex(5);
                setShowGallery(true);
              }}
              src={galleryImg6}
              alt="galleryImg6"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(6);
                setShowGallery(true);
              }}
              src={galleryImg7}
              alt="galleryImg7"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(7);
                setShowGallery(true);
              }}
              src={galleryImg8}
              alt="galleryImg8"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(4);
                setShowGallery(true);
              }}
              src={galleryImg5}
              alt="galleryImg5"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:max-w-[50%] rounded-md cursor-pointer">
            <Image
              onClick={() => {
                setChangeIndex(8);
                setShowGallery(true);
              }}
              src={galleryImg9}
              alt="galleryImg11"
              width={500}
              height={500}
              className="w-full rounded-md h-full"
            />
          </div>
          <div className="w-full lg:max-w-[50%] grid grid-cols-1 md:grid-cols-2 gap-8">
            <Image
              onClick={() => {
                setChangeIndex(9);
                setShowGallery(true);
              }}
              src={galleryImg10}
              alt="galleryImg10"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(10);
                setShowGallery(true);
              }}
              src={galleryImg11}
              alt="galleryImg11"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(11);
                setShowGallery(true);
              }}
              src={galleryImg12}
              alt="galleryImg12"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
            <Image
              onClick={() => {
                setChangeIndex(8);
                setShowGallery(true);
              }}
              src={galleryImg9}
              alt="galleryImg9"
              width={250}
              height={250}
              className="rounded-md w-full cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="mt-20">
        <Newsletter />
      </div>

      {showGallery && (
        <div className="fixed top-0 left-0 h-screen w-full bg-black z-50">
          <div
            onClick={() => setShowGallery(false)}
            className="absolute z-50 top-5 right-5 cursor-pointer"
          >
            <IoIosClose className="text-white text-4xl" />
          </div>

          <div className="w-full h-full flex items-center">
            <Swiper
              className="overflow-visible"
              speed={2000}
              slidesPerView={1}
              initialSlide={changeIndex}
              navigation
              modules={[Navigation]}
            >
              {ourGallery.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="w-full h-screen flex items-center justify-center px-8 md:px-12">
                    <Image
                      src={item.image}
                      alt="gallery-image"
                      className="max-h-[90vh] w-auto object-contain rounded-md"
                      priority
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
}
