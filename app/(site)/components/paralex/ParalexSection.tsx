"use client";
import { useScroll, motion, useTransform } from "framer-motion";
import { StaticImageData } from "next/image";
import React, { useRef } from "react";

type props = {
  id: number;
  type: string;
  number: string;
  title: React.ReactNode;
  location: string;
  year: string;
  bg: string | StaticImageData;
};

export default function ParalexSection({ item }: { item: props }) {
     const ref = useRef(null);
      const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
      });
    
      const scale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
      const y = useTransform(scrollYProgress , [0 , 1] , [0 , 150]);
  return (
        <motion.div
          ref={ref}
          className="bg-cover bg-no-repeat bg-center top-0 left-0 h-full relative "
          style={{
            backgroundImage: `url(${item.bg})`,
            scale,
            y
          }}
          transition={{duration: 1 , ease: "linear" }}
        >
           <div className="absolute inset-0 bg-black/60 pointer-events-none"></div>
          <div className="relative z-10 px-8 py-8">
            <div className="flex items-center justify-between">
              <div className="text-white text-base w-fit px-6 py-2 rounded-full border border-gray-200">
                {item.type}
              </div>
              <span className="text-prim text-4xl md:text-8xl">{item.number}</span>
            </div>
            <div className="mt-8 flex flex-col justify-between h-[50vh]">
              <h2 className="font-golosText text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-gray-500 font-semibold">
                {item.title}
              </h2>
              <p className="text-2xl font-golosText text-gray-200 font-medium">
                {item.location}
              </p>
              <span className="text-2xl font-golosText text-gray-200 font-medium">
                {item.year}
              </span>
            </div>
          </div>
        </motion.div>
  )
}
