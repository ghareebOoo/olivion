import React from 'react'

export default function Banner() {
  return (
    <div className='mt-20 relative bg-[url("/images/banner.jpg")] bg-cover bg-no-repeat bg-center w-full h-screen'>
        <div className='h-full flex flex-col justify-center items-center gap-16'>
          <h2 className="text-xl text-white font-medium relative w-fit border border-gray-400 rounded-full px-6 before:absolute before:w-3 before:h-3 before:bg-prim before:rounded-full before:left-1 before:top-[50%] before:translate-y-[-50%]">Your Best Choice</h2>
          <p className='md:max-w-[460px] text-center text-white text-4xl sm:text-5xl md:text-6xl font-bold font-golosText'>Let{`'`}s Start <span className='text-prim'>Your New Dream</span> Project</p>
          <button className='cursor-pointer px-6 text-4xl py-3 rounded-full bg-[#5b6063] text-white transition-all duration-300 hover:bg-prim'>Get A Quote</button>
        </div>
    </div>
  )
}
