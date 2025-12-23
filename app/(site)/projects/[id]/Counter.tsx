"use client";
import { useInView } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
type props = {
  num: string;
  title: string;
};

export default function Counter({ num, title}: props) {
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
        <div className="p-10 border border-gray-400 flex flex-col gap-5">
          <span className="text-black font-bold text-4xl">
            ({count} M2)
          </span>
          <h2 className="text-2xl font-medium font-golosText">
            {title}
          </h2>
        </div>
      )}
    </div>
  );
}
