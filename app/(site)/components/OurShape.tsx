import React from "react";

type props = {
  heading: string;
  span: string;
  de: string;
  sc: string;
  desc?: string;
};

export default function OurShape({ heading, span, de, sc , desc }: props) {
  return (
    <div className="w-full flex flex-col lg:flex-row relative">
      <div className={`block lg:hidden absolute right-4 -top-20 w-px ${desc ? "h-[430px]" : "h-[270px]"} bg-gray-700`}></div>
      <div className="block lg:hidden  absolute -top-10 left-0 w-full h-px bg-gray-700"></div>
      <div className="relative flex items-center justify-start lg:justify-center w-full lg:max-w-[30%]">
        <h2 className="text-xl text-black font-medium relative w-fit border border-gray-400 rounded-full px-6 before:absolute before:w-3 before:h-3 before:bg-prim before:rounded-full before:left-1 before:top-[50%] before:translate-y-[-50%]">
          <div className="hidden lg:block absolute -right-4 top-[-100px] w-px h-[260px] bg-gray-700"></div>
          <div className="hidden lg:block  absolute -top-10 right-[-120px] w-[400px] h-px bg-gray-700"></div>
          {heading}
        </h2>
      </div>
      <div className="w-full lg:max-w-[70%]">
        <p className="max-w-[260px] md:max-w-[480px] lg:max-w-max mt-5 lg:mt-20 text-start text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black font-golosText">
          {de} <span className="text-prim">{span}</span> {sc}
        </p>
        <p className="max-w-[230px] md:max-w-[430px] lg:max-w-[580px] mt-3 text-base font-medium text-gray-400">{desc}</p>
      </div>
    </div>
  );
}
