"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import Link from "next/link";
import React, { useMemo } from "react";
import { FaGreaterThan } from "react-icons/fa6";

import projectsData from "../../../../jsonData/ProjectsData.json";
import detailsData from "../../../../jsonData/DetailsData.json";
import relatedProjectsData from "../../../../jsonData/ProjectsData.json";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import Counter from "./Counter";

import Gallery1 from "../../../../public/images/gallery-1.jpg";
import Gallery2 from "../../../../public/images/gallery-2.jpg";
import Gallery3 from "../../../../public/images/gallery-3.jpg";
import Gallery4 from "../../../../public/images/gallery-4.jpg";
import Gallery5 from "../../../../public/images/gallery-5.jpg";
import Gallery6 from "../../../../public/images/gallery-6.jpg";
import OurShape from "../../components/OurShape";
import Newsletter from "../../components/Newsletter";

type props = {
  num: string;
  title: string;
};

export default function ProjectDetails({ id }: { id: string }) {
  const data: props[] = useMemo(
    () => [
      {
        num: "30",
        title: "bedroom",
      },
      {
        num: "22",
        title: "bathroom",
      },
      {
        num: "29",
        title: "workspace",
      },
      {
        num: "12",
        title: "Kitchen area",
      },
    ],
    []
  );

  const gallerys = useMemo(
    () => [
      {
        image: Gallery1,
      },
      {
        image: Gallery2,
      },
      {
        image: Gallery3,
      },
      {
        image: Gallery4,
      },
      {
        image: Gallery5,
      },
      {
        image: Gallery6,
      },
    ],
    []
  );

  const myProject = projectsData.find((item) => item.id === Number(id));

  if (!myProject) {
    return (
      <div className="py-24 px-4 md:px-8 text-prim flex flex-col justify-center items-center">
        <h1 className="text-4xl md:text-6xl mt-10">Project Not Found!</h1>
        <div className="flex items-center gap-5 mt-3">
          <Link
            href={"/projects"}
            className="text-white bg-prim hover:text-prim text-xl transition-all duration-300 mt-5 border border-gray-300 px-4 py-2 rounded hover:bg-white"
          >
            Back To Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-2xl md:text-4xl lg:text-6xl text-white font-semibold">
            Projects Details
          </h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <Link
              href="/projects"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Projects
            </Link>{" "}
            <FaGreaterThan className="hidden md:block text-2xl text-white" />{" "}
            <span className="hidden md:block md:text-base lg:text-2xl text-gray-100">
                {myProject.title}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-10 px-4 md:px-8">
        <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold">
          {myProject.title}
        </h2>
        <div className="mt-10 border-b border-gray-600 pb-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          <div className="flex flex-col items-start">
            <h2 className="text-gray-400">Architect:</h2>
            <h3 className="font-golosText text-xl">Themelexus</h3>
          </div>

          <div className="flex flex-col items-start">
            <h2 className="text-gray-400">Project Type:</h2>
            <h3 className="font-golosText text-xl flex flex-wrap">
              {myProject.tags.map((tag, index) => (
                <span key={index} className="flex">
                  {tag}
                </span>
              ))}
            </h3>
          </div>

          <div className="flex flex-col items-start">
            <h2 className="text-gray-400">Client:</h2>
            <h3 className="font-golosText text-xl">David Oswald</h3>
          </div>

          <div className="flex flex-col items-start">
            <h2 className="text-gray-400">Terms:</h2>
            <h3 className="font-golosText text-xl">6 Month</h3>
          </div>

          <div className="flex flex-col items-start">
            <h2 className="text-gray-400">Strategy:</h2>
            <h3 className="font-golosText text-xl">Minimalistic</h3>
          </div>

          <div className="flex flex-col items-start">
            <h2 className="CalSans text-gray-400 tracking-wider">Date:</h2>
            <h3 className="GolosText text-xl">{myProject.date}</h3>
          </div>
        </div>
        <div className="mt-5 rounded-md">
          <Image
            src={myProject.image}
            alt={myProject.title}
            width={500}
            height={500}
            className="w-full rounded-md object-cover"
          />
        </div>
        <div className="mt-10">
          <h3 className="text-2xl md:text-4xl lg:text-6xl xl:text-8xl font-semibold">
            Design in Details
          </h3>
          <p className="text-gray-500 text-base my-5">
            Considering the physical, mental, and emotional needs of people,
            interior designers use human-centered approaches to address how we
            live today. Creating novel approaches to promoting health, safety,
            and welfare, contemporary interiors are increasingly inspired by
            biophilia as a holistic approach to promoting health, safety, and
            welfare, contemporary interiors are increasingly inspired by
            biophilia as a holistic approach to design. By definition, interior
            design encompasses diverse aspects of our environment. The
            discipline extends to building materials and finishes; casework,
            furniture.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            {detailsData.map((de, index) => (
              <div key={index} className="flex gap-2">
                <FaCheckCircle className="text-2xl text-prim" />
                <p className="font-golosText text-base text-gray-500">
                  <span className="font-calSans text-black font-semibold">
                    {de.title}
                  </span>{" "}
                  {de.pere}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border border-gray-400 rounded-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {data.map((item: props, index) => (
            <Counter key={index} {...item} />
          ))}
        </div>

        <div className="mt-10">
          <h4 className="text-2xl md:text-4xl lg:text-6xl xl:text-8xl font-semibold">
            Incridble Result
          </h4>
          <p className="text-gray-500 font-golosText text-base mt-5">
            Establishing multi-sensory experiences, we can design interiors that
            resonate across ages and demographics. These rooms and spaces
            connects us to nature as a proven way to inspire us, boost our
            productivity, and create greater well-being. Beyond these benefits,
            by reducing stress and enhancing creativity, we can also expedite
            healing. In our increasingly urbanized cities, biophilia advocates a
            more humanistic approach to design. The result is biophilic
            interiors that celebrate how we live, work and learn with nature.
            The term translates to ‘the love of living things’ in ancient Greek
            (philia = the love of / inclination towards), and was used by
            German-born American psychoanalyst Erich Fromm in The Anatomy of
            Human Destru ctiveness (1973).
          </p>
        </div>

        <div className="mt-10">
          <Swiper
            slidesPerView={2}
            loop={true}
            autoplay={{ delay: 3000 }}
            modules={[Autoplay]}
            speed={2000}
            breakpoints={{
              1200: { slidesPerView: 2 },
              575: { slidesPerView: 1 },
            }}
          >
            {gallerys.map((item, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={item.image}
                  width={500}
                  height={500}
                  alt={`gallerys-image-${index}`}
                  className="w-full h-[500px] object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-30">
          <OurShape
            heading={"Related Projects"}
            span={"our project"}
            de={"Explore"}
            sc={"showcase"}
          />
        </div>

        <div className="mt-30">
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 3000,
            }}
            modules={[Autoplay]}
            speed={2000}
            breakpoints={{
              1280: { slidesPerView: 3 },
              991: { slidesPerView: 2 },
              575: { slidesPerView: 1 },
            }}
          >
            {relatedProjectsData.map((item, index) => (
              <SwiperSlide key={index}>
                <Link
                  href={`/projects/${item.id}`}
                  key={index}
                  className="group"
                >
                  <div className="cursor-pointer relative overflow-hidden rounded-md before:absolute before:inset-0 before:bg-black/50 group-hover:before:opacity-0 transition-all duration-500">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={300}
                      height={500}
                      className="w-full h-[500px] rounded-md transition-all duration-500 group-hover:scale-110"
                    />
                    <span className="absolute top-5 left-5 px-4 py-2 rounded-full border border-gray-400 bg-gray-400 text-gray-200 transition-all duration-500 hover:border-prim hover:bg-prim">
                      {item.tags}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-col gap-5">
                    <h3 className="text-2xl font-golosText font-bold">
                      {item.title}
                    </h3>
                    <div className="flex flex-col gap-2.5">
                      <h4 className="text-2xl font-golosText font-bold">
                        {item.location}
                      </h4>
                      <span className="font-semibold text-base text-gray-500">
                        {item.date}
                      </span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className="mt-10">
        <Newsletter />
      </div>
    </>
  );
}
