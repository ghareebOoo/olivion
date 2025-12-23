import React from "react";
import ParalexSection from "./ParalexSection";
import paralexData from "../../../../jsonData/ParalexData.json";

export default function Paralex() {
  return (
    <>
      <div className="mt-20 pb-8">
        {paralexData.map((item, index) => (
          <ParalexSection key={index} item={item} />
        ))}
      </div>
    </>
  );
}
