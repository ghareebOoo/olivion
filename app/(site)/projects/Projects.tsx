import Link from "next/link";
import React from "react";
import { FaGreaterThan } from "react-icons/fa6";

import projectsData from "../../../jsonData/ProjectsData.json";
import Image from "next/image";
import Newsletter from "../components/Newsletter";

export default function Projects() {
  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-6xl text-white md:text-8xl font-semibold">Projects</h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl" />{" "}
            <span className="text-2xl">Projects</span>
          </div>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {projectsData.map((item, index) => (
          <Link href={`/projects/${item.id}`} key={index} className="group">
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
        ))}
      </div>

      <div className="mt-20">
        <Newsletter />
      </div>
    </>
  );
}
