// import React from 'react'

import Image from "next/image";
import imageNotFound from "../public/images/404.png";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <div className='relative bg-body z-20 flex justify-center items-center text-center flex-col h-screen w-full'>
        <Image src={imageNotFound} alt='page404'/>
        <div className='w-full page404Left h-full bg-[url("/images/404-bg.jpg")] bg-no-repeat absolute z-10 left-0 top-0'></div>
        <div className='w-full page404Right h-full bg-[url("/images/404-bg.jpg")] bg-no-repeat absolute z-10 right-0 top-0'></div>
        <div className='my-5'>
        <h2 className='text-4xl md:text-6xl'>
          <span className='text-(--prim)'>Oops!</span>
          Page not found!
        </h2>
      </div>
      <p className='text-gray-400 w-full lg:w-[30%]'>We searched everywhere but couldn{`'`}t find what your{`'`}e looking for. Let{`'`}s find a better place for you to go.</p>
      <Link href={"/"} className='mt-5 relative z-50'>
      <button className='font-golosText px-6 py-3 border border-gray-300 rounded-md font-semibold hover:bg-prim hover:text-white hover:border-transparent transition-all duration-300 cursor-pointer'>Back To Home</button>
      </Link>
      </div>
    </>
  )
}
