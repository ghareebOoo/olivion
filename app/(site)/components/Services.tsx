import OurShape from "./OurShape";
import Image, { StaticImageData } from "next/image";
import ServicesData from "../../../jsonData/ServicesData.json";

import { MdArrowOutward } from "react-icons/md";

type props = {
  number: string;
  title: string;
  des: string;
  image: string | StaticImageData;
};

export default function Services() {
  return (
    <div className="relative lg:before:absolute lg:before:content-[''] before:w-[850px] before:bottom-[-250px] before:bg-[url('/images/service-bg.png')] before:h-[500px] before:bg-cover before:bg-no-repeat before:left-1/2 before:-translate-x-1/2 px-4 md:px-8 mt-30 pb-60">
      <OurShape
        heading={"Our Services"}
        span={"comprehensive interior design"}
        de={"Explore our"}
        sc={"services"}
        desc={
          "We specialize in transforming visions into reality. Explore our portfolio of innovative architectural and interior design projects crafted with precision."
        }
      />
      <div className="mt-10">
        <div className="flex flex-col gap-5">
          {ServicesData.map((item: props, index) => {
            return (
              <div
                key={index}
                className="w-full border-b border-gray-700 pb-4 group cursor-pointer"
              >
                <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-5">
                  <div className="w-full lg:max-w-[70%] flex flex-col lg:flex-row gap-4">
                    <span className="font-bold text-4xl">{item.number}</span>
                    <div className="flex flex-col gap-2">
                      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-golosText font-bold text-black">
                        {item.title}
                      </h2>
                      <p className="lg:max-w-md text-base font-golosText font-normal text-gray-400">
                        {item.des}
                      </p>
                    </div>
                  </div>
                  <div className="w-full lg:max-w-[30%] flex flex-col lg:flex-row lg:items-center gap-4">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={250}
                      height={200}
                      className="rounded-md border border-black w-full lg:w-[250px] h-full object-cover group-hover:scale-90 lg:scale-0 lg:opacity-0 lg:group-hover:opacity-100 lg:group-hover:scale-100 transition-all duration-700"
                    />
                    <div className="w-10 h-10 rounded-full bg-transparent flex justify-center items-center group-hover:bg-prim group-hover:rotate-45 transition-all duration-700">
                      <MdArrowOutward className="text-4xl text-black group-hover:text-gray-200 transition-all duration-700" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <h3 className="absolute bottom-1 left-0 lg:left-40 text-gray-400 text-[80px] md:text-9xl font-semibold font-golosText opacity-10">
        Olivion
      </h3>
    </div>
  );
}
