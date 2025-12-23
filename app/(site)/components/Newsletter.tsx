import React from 'react'
import { MdArrowOutward } from 'react-icons/md'

export default function Newsletter() {
  return (
    <div className='my-20 h-screen relative'>
        <div className='px-4 md:px-8 relative z-20 h-full flex flex-col items-center justify-center gap-8'>
            <h2 className="text-base md:text-xl text-black font-medium relative w-fit border border-gray-400 rounded-full px-6 before:absolute before:w-3 before:h-3 before:bg-prim before:rounded-full before:left-1 before:top-[50%] before:translate-y-[-50%]">Subscribe to the newsletter</h2>
            <p className='md:max-w-[590px] text-center text-black text-4xl sm:text-5xl md:text-6xl font-bold font-golosText'>Join  <span className='text-prim'>Our Newsletter Stay</span> Up To Date</p>
            <p className='md:max-w-[470px] text-center text-black font-normal text-base'>Join our newsletter. Learn something new, gain access to exclusive content, and stay informed with the latest updates in the industry.</p>
            <div className='w-full h-[50px] max-w-[650px] relative'>
                <input type='email' className='w-full h-full max-w-[650px] border-b border-b-gray-400 outline-none' placeholder='Email Addrerss...'/>
                <div className="absolute right-0 top-0 w-10 h-10 rounded-full bg-transparent flex justify-center items-center hover:bg-prim hover:rotate-45 transition-all duration-700">
                    <MdArrowOutward className="text-4xl text-black group-hover:text-gray-200 transition-all duration-700"/>
                </div>
            </div>
        </div>
        <div className='w-full max-w-[50%] bg-[url("/images/newsletter-bg.png")] bg-cover bg-center bg-no-repeat absolute z-10 h-full left-0 top-0 rotate-y-180'></div>
        <div className='w-full max-w-[50%] bg-[url("/images/newsletter-bg.png")] bg-cover bg-center bg-no-repeat absolute z-10 h-full right-0 top-0'></div>
    </div>
  )
}
