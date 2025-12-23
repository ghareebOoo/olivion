"use client";
import { useInView } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
type props = {
  num: string;
  title: string;
  desc: string;
};

export default function Counter({ num, title, desc }: props) {
  const [count, setCount] = useState(0);
  const myDiv = useRef(null);
  const inview = useInView(myDiv);

  useEffect(() => {
    const duration = 5000;
    const fps = 60;
    const totalFrames = Math.round((duration / 1000) * fps);
    const increament = Number(num) / totalFrames;
    let start = 0;
    const intervalTime = 1000 / fps;

    const timer = setInterval(() => {
      start += increament;
      if (start >= Number(num)) {
        start = Number(num);
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, intervalTime);
  }, [num , inview]);

  return (
    <div ref={myDiv}>
      {inview && (
        <div className="flex flex-col gap-5">
          <span className="text-black font-bold text-4xl">
            {count} {num !== "2013" && "+"}
          </span>
          <h2 className="text-2xl font-semibold font-golosText border-t border-gray-700 pt-4">
            {title}
          </h2>
          <p className="text-gray-400 text-base font-golosText">{desc}</p>
        </div>
      )}
    </div>
  );
}
