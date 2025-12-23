"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaGreaterThan } from "react-icons/fa6";

import blogData from "../../../jsonData/BlogsData.json";
import Image from "next/image";

type BlogProps = {
  id: string;
  image: string;
  imageDte: string;
  tag: string;
  postby: string;
  date: string;
  title: string;
  desc: string;
};
export default function Blog() {
  const [data, setData] = useState<BlogProps[]>(blogData.slice(0, 10));

  const [showMore, setShowMore] = useState(true);

  const handleShowMore = () => {
    setData(blogData);
  };

  const handleShowLess = () => {
    setData(blogData.slice(0, 10));
  };

  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-6xl text-white md:text-8xl font-semibold">Blogs</h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <span className="text-gray-100 text-2xl">Blogs</span>
          </div>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {data.map((item, index) => (
          <Link href={`/blog/${item.id}`} key={index} className="group">
            <div className="cursor-pointer relative overflow-hidden rounded-md before:absolute before:inset-0 before:bg-black/50 group-hover:before:opacity-0 transition-all duration-500">
              <Image
                src={item.image}
                alt={item.title}
                width={300}
                height={250}
                className="w-full h-[250px] rounded-md transition-all duration-500 group-hover:scale-110"
              />
              <span className="absolute top-5 left-5 px-4 py-2 rounded-full border border-gray-400 bg-gray-400 text-gray-200 transition-all duration-500 hover:border-prim hover:bg-prim">
                {item.tag}
              </span>
            </div>
            <div className="mt-5 flex flex-col gap-5">
              <div className="text-gray-500 text-base font-medium">
                by <span className="text-prim">Admin</span>{" "}
                <span>- {item.date}</span>
              </div>
              <h3 className="text-2xl font-golosText font-bold">
                {item.title}
              </h3>
              <p className="text-gray-500 font-normal text-base">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 mb-20">
        {showMore ? (
          <button
            onClick={() => {
              setShowMore(false);
              handleShowMore();
            }}
            className="mx-auto block cursor-pointer px-6 py-2 rounded-md bg-prim transition-all duration-500 text-white hover:bg-black"
          >
            See More
          </button>
        ) : (
          <button
            onClick={() => {
              setShowMore(true);
              handleShowLess();
            }}
            className="mx-auto block cursor-pointer px-6 py-2 rounded-md bg-prim transition-all duration-500 text-white hover:bg-black"
          >
            See Less
          </button>
        )}
      </div>
    </>
  );
}
