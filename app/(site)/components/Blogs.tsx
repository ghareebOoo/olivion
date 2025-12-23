import React from "react";
import OurShape from "./OurShape";
import blogData from "../../../jsonData/BlogsData.json";
import Image from "next/image";
export default function Blogs() {
  return (
    <div className="px-4 md:px-8 mt-20">
      <OurShape
        heading={"Our latest Blogs"}
        span={"Take A look At"}
        de={"Our Latest Blog"}
        sc={"& Articles."}
      />
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          {blogData.slice(0, 1).map((blog, index) => (
            <div key={index} className="">
              <div className="group relative w-full rounded-md cursor-pointer overflow-hidden">
                <Image
                  src={blog.image}
                  alt=""
                  width={500}
                  height={200}
                  className="w-full rounded-md transition-all duration-300 group-hover:scale-105"
                />
                <span className="absolute top-5 left-5 px-4 py-2 rounded-full bg-prim text-white text-base font-semibold">
                  {blog.tag}
                </span>
              </div>
              <div className="mt-5 flex flex-col gap-4">
                <span className="text-base font-normal">
                  by{" "}
                  <span className="text-prim font-semibold">{blog.postby}</span>
                </span>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-golosText">
                  {blog.title}
                </h2>
                <p className="text-gray-400 font-medium text-xl">{blog.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5">
          {blogData.slice(0, 3).map((blog, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-start md:items-stretch gap-4"
            >
              <div className="group relative w-full md:max-w-[40%] rounded-md cursor-pointer overflow-hidden">
                <Image
                  src={blog.image}
                  alt=""
                  width={500}
                  height={200}
                  className="w-full h-[300px] object-cover rounded-md transition-all duration-300 group-hover:scale-105"
                />
                <span className="absolute top-5 left-5 px-4 py-2 rounded-full bg-prim text-white text-base font-semibold">
                  {blog.tag}
                </span>
              </div>
              <div className="w-full md:max-w-[60%] flex flex-col justify-between gap-4 md:gap-0">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 font-medium text-base">
                    {blog.date}
                  </span>
                  <span className="text-base font-normal">
                    by{" "}
                    <span className="text-prim font-semibold">
                      {blog.postby}
                    </span>
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold font-golosText">
                  {blog.title}
                </h2>
                <p className="text-gray-400 font-medium text-base">
                  {blog.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
