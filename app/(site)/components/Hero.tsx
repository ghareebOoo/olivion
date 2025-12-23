import React from "react";

import heroOne from "../../../public/images/Hero-img.jpg";
import heroTwo from "../../../public/images/hero-img2.jpg";
import Image from "next/image";
import { CiPlay1 } from "react-icons/ci";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  return (
    <div className="min-h-[30vh] relative z-10 before:-z-10 before:absolute before:content-[''] before:bg-[url('/images/Hero-bg.png')] before:top-[50%] before:left-[50%] before:translate-x-[-50%] before:translate-y-[-50%] before:w-full before:h-full before:bg-cover before:bg-no-repeat bg-center">
      <div className="hidden lg:block absolute top-[47%] left-[30%] w-[420px] h-[420px] rounded-full bg-white shadow-[0_0_40px_rgba(131,131,131,0.1)] translate-x-[-50%] translate-y-[-50%]"></div>
      <div className="hidden lg:block absolute top-[64%] left-[5%] w-[600px] h-[600px] rounded-full bg-gray-300 shadow-[0_0_40px_rgba(131,131,131,0.1)] translate-x-[-50%] translate-y-[-50%]"></div>
      <div className="hidden xl:block absolute top-50 left-70">
        <Image
          src={heroTwo}
          alt="heroTwo"
          className="rounded-full w-[280px] h-24"
        />
        <div className="cursor-pointer absolute top-[20%] right-[10%] bg-[#ffffff4d] flex items-center justify-center w-[60px] h-[60px] rounded-full">
          <CiPlay1 className="text-4xl text-white" />
        </div>
      </div>

      <div className="relative px-4 md:px-8 pt-30 pb-8 flex flex-col lg:flex-row items-stretch gap-8">
        <div className="w-full flex flex-col justify-between gap-5">
          <h2 className="text-xl text-black font-medium relative w-fit border border-gray-400 rounded-full px-6 before:absolute before:w-3 before:h-3 before:bg-prim before:rounded-full before:left-1 before:top-[50%] before:translate-y-[-50%]">
            Trusted Design Partner
          </h2>
          <div className="flex flex-col gap-5">
            <h3 className="font-golosText text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-black">
              Find Your Inspired{" "}
              <span className="text-prim">Interior Design</span>
            </h3>
            <p className="text-base font-normal text-black max-w-[250px]">
              Whether it’s your home, office, or a commercial project, we are
              always dedicated to bringing your vision to life.
            </p>
          </div>
          <button
            className="group flex items-center justify-center gap-2 cursor-pointer bg-transparent border border-prim hover:bg-prim transition-all duration-300 w-fit px-5 py-3 rounded-full"
          >
            <span className="text-black group-hover:text-white transition-all duration-300">Get a Quote!</span>
            <FaArrowRight className="text-2xl transition-all duration-300 text-black group-hover:text-white"/>
          </button>
        </div>
        <div className="w-full">
          <Image src={heroOne} alt="heroOne" className="rounded-md"/>
        </div>
      </div>
    </div>
  );
}
