import React from "react";
import OurShape from "./OurShape";
import Image from "next/image";

import pricingImage from "../../../public/images/pricing-banner.jpg";
import { FaCheck } from "react-icons/fa6";

export default function Plans() {
  return (
    <div className="px-4 md:px-8 mt-30">
      <OurShape
        heading={"our pricing plans"}
        span={"Design your"}
        de={"space, know"}
        sc={"services"}
      />
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <div className="relative rounded-md overflow-hidden">
          <Image
            src={pricingImage}
            alt="pricingImage"
            width={350}
            height={500}
            className="rounded-md h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <h2 className="absolute top-24 text-white font-bold font-golosText p-4 text-4xl">
            Your dreams,{" "}
            <span className="text-prim">our mission, let{`'`}s</span> make it
            happen.
          </h2>
        </div>

        <div className="bg-white rounded-md p-5 relative overflow-hidden">
          <div>
            <h2 className="text-black font-semibold text-4xl">Basic Plan</h2>
            <p className="mt-5 text-gray-400 font-medium text-xl">
              Our foundation plan offers essential features at an affordable
              price, ready to take without breaking the bank.
            </p>
            <div className="mt-8 border-b border-gray-700 pb-4 text-[26px] md:text-4xl lg:text-6xl text-prim font-bold">
              $99.0
              <span className="relative text-black md:-top-10 text-3xl font-semibold">
                / Per Month
              </span>
            </div>
          </div>

          <div className="my-8 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Individuals & small projects
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Access to design features
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Limited library of decorative items
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Email support
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Monthly updates
              </p>
            </div>
          </div>

          <button className="cursor-pointer relative z-40 px-6 py-3 rounded-full border border-prim bg-transparent text-black transition-all duration-700 hover:text-white hover:bg-prim">
            Get Started Now
          </button>

          <div className="absolute z-30 bottom-0 right-0 bg-[url('/images/pricing-card-bg.png')] bg-cover w-[500px] h-[340px]"></div>
        </div>

        <div className="bg-white rounded-md p-5 relative overflow-hidden">
          <div>
            <h2 className="text-black font-semibold text-4xl">Premium plans</h2>
            <p className="mt-5 text-gray-400 font-medium text-xl">
              Our Premium plans unlocks tools and broader, ideal for growing
              teams ready to take their projects to the next level.
            </p>
            <div className="mt-8 border-b border-gray-700 pb-4 text-[26px] md:text-4xl lg:text-6xl text-prim font-bold">
              $169.0
              <span className="relative text-black md:-top-10 text-3xl font-semibold">
                / Per Month
              </span>
            </div>
          </div>

          <div className="my-8 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Small teams & growing businesses
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Full access to design features
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Extended library of decorative items
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Priority email support
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="text-prim text-xl" />
              <p className="text-[14px] md:text-base font-medium font-golosText">
                Bi-weekly updates
              </p>
            </div>
          </div>

          <button className="cursor-pointer relative z-40 px-6 py-3 rounded-full border border-prim bg-transparent text-black transition-all duration-700 hover:text-white hover:bg-prim">
            Get Started Now
          </button>

          <div className="absolute z-30 bottom-0 right-0 bg-[url('/images/pricing-card-bg.png')] bg-cover w-[500px] h-[340px]"></div>
        </div>
      </div>
    </div>
  );
}
