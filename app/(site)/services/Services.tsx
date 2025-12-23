import Link from "next/link";
import React from "react";
import { FaGreaterThan } from "react-icons/fa6";
import OurShape from "../components/OurShape";

import servicesData from "../../../jsonData/ServicesPageData.json";
import Image from "next/image";
import Newsletter from "../components/Newsletter";

export default function Services() {
  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-6xl text-white md:text-8xl font-semibold">Services</h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <span className="text-gray-100 text-2xl">Services</span>
          </div>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8">
        <OurShape 
          heading={"Our Services"}
          span={"comprehensive interior design"}
          de={"Explore our"}
          sc={"services"}
          desc={
            "We specialize in transforming visions into reality. Explore our portfolio of innovative architectural and interior design projects crafted with precision."
          }
        />
      </div>

      <div className="px-4 md:px-8 mt-30 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {servicesData.map((item, index) => (
          <div
            key={index}
            className="relative before:absolute before:content-[''] before:bg-black/50 before:inset-0  overflow-hidden rounded-md"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={250}
              height={500}
              className="rounded-md h-[500px] w-full object-cover"
            />
            <span className="text-white text-4xl absolute top-5 left-5">
              0{item.id}
            </span>
            <div className="absolute bottom-10 left-5">
              <h3 className="text-2xl font-bold text-white">{item.title}</h3>
              <p className="mt-5 text-gray-200 font-normal text-base">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <Newsletter />
      </div>
    </>
  );
}
