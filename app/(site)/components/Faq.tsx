"use client";
import React, { useState } from "react";
import faqData from "../../../jsonData/FaqData.json";
import OurShape from "./OurShape";
import { FaPlus, FaMinus } from "react-icons/fa6";
import faqImage from "../../../public/images/faq-banner.jpg";
import Image from "next/image";

export default function Faq() {
  const [showAnswer, setShowAnswer] = useState<number | null>(null);
  return (
    <div className="px-4 md:px-8 mt-30">
      <OurShape
        heading={"Popular Queries"}
        span={"Quick and clear"}
        de={"Answers To Your Key"}
        sc={"services"}
      />
      <div className="mt-16 flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:max-w-[70%] flex flex-col gap-5">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden border-b border-b-gray-400 pb-6"
            >
              <div className="cursor-pointer flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-prim text-2xl font-semibold">
                    {faq.id}
                  </span>
                  <h3 className="font-golosText text-slate-900 text-base sm:text-xl lg:text-2xl">
                    {faq.question}
                  </h3>
                </div>
                <button
                  onClick={() =>
                    setShowAnswer(showAnswer === index ? null : index)
                  }
                  className="cursor-pointer"
                >
                  {showAnswer === index ? (
                    <FaMinus className="text-2xl text-prim" />
                  ) : (
                    <FaPlus className="text-2xl text-prim" />
                  )}
                </button>
              </div>

              <p
                className={`text-base font-medium text-black ${
                  showAnswer === index
                    ? "max-h-[300px] opacity-100 py-2"
                    : "max-h-px opacity-0 py-0"
                } transition-all duration-700`}
              >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 lg:mt-0 w-full lg:max-w-[30%] flex items-start flex-col md:flex-row md:items-center lg:items-start lg:flex-col gap-4">
          <Image
            src={faqImage}
            alt="faqImage"
            width={250}
            height={100}
            className="w-full max-w-[450px] lg:max-w-max h-[300px] overflow-hidden rounded-md"
          />
          <div>
            <h3 className="mb-4 text-2xl font-semibold">
              Still looking for answers or need a fun chat?
            </h3>
            <p className="text-base text-gray-400 font-medium">
              Our team will guide you through our design process, project
              specifications and cost estimate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
