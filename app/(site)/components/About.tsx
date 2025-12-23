import React from "react";
import OurShape from "./OurShape";
import aboutOne from "../../../public/images/About-1.jpg";
import aboutTwo from "../../../public/images/About-2.jpg";
import aboutThree from "../../../public/images/About-3.jpg";
import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-[30vh] relative z-10 before:-z-10 before:absolute before:content-[''] before:bg-[url('/images/Hero-bg.png')] before:top-[50%] before:left-[50%] before:translate-x-[-50%] before:translate-y-[-50%] before:w-full before:h-full before:bg-cover before:bg-no-repeat bg-center">
      <div className="px-4 md:px-8 pt-20 pb-8">
        <OurShape
          heading={"About Olivion"}
          span={"Interior Designs, Crafting"}
          de={"We Shape"}
          sc={"Timeless and Inspiring Spaces"}
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <Image
            src={aboutOne}
            alt="aboutOne"
            className="w-full rounded-md transition-all duration-700 hover:-translate-y-4"
          />
          <Image
            src={aboutTwo}
            alt="aboutTwo"
            className="w-full rounded-md xl:mt-8 transition-all duration-700 hover:-translate-y-4"
          />
          <Image
            src={aboutThree}
            alt="aboutThree"
            className="w-full rounded-md xl:mt-16 transition-all duration-700 hover:-translate-y-4"
          />
        </div>
      </div>
    </div>
  );
}
