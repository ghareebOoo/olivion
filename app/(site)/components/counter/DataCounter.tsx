"use client"

import { useMemo } from "react"
import Counter from "./Counter"

type props = {
    num: string;
    title: string;
    desc: string;
}

export default function DataCounter() {

    const data: props[] = useMemo(()=>[
        {
            num: "2013",
            title: "Years experience",
            desc: "Improving homes with expert craftsmanship for years"
        },
        {
            num: "190",
            title: "Projects completed",
            desc: "Over 250 successful projects delivered with quality and care"
        },
        {
            num: "260",
            title: "Skilled Tradespeople",
            desc: "Our team of 30 experts ensures top-quality results"
        },
        {
            num: "328",
            title: "Client satisfaction",
            desc: "All of our clients are satisfied with our work and service"
        },
    ],[])
  return (
    <div className='px-4 md:px-8 pt-16 pb-8'>
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {data.map((item:props , index)=>(
            <Counter key={index} {...item} />
        ))}
        </div>
    </div>
  )
}
