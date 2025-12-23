import Link from "next/link";
import React from "react";
import { FaGreaterThan } from "react-icons/fa6";
import OurShape from "../../components/OurShape";

import imageOne from "../../../../public/images/About-1.jpg"
import Image from "next/image";

export default function Contact() {
  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-6xl text-white md:text-8xl font-semibold">
            Contact Us
          </h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <span className="text-gray-100 text-2xl">Contact Us</span>
          </div>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8">
        <OurShape
          heading={"get in touch"}
          span={"Mind? Let’s Make"}
          de={"Have a Project in "}
          sc={"It Happen"}
        />
      </div>

      <div className="px-4 md:px-8 mt-30 mb-20">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
            <div>
                <span className="text-gray-700 text-base font-medium">Address:</span>
                <p className="mt-5 text-2xl font-semibold md:max-w-[350px]">5609 E Sprague Ave, Spokane Valley, WA 99212, USA</p>
            </div>

            <div>
                <span className="text-gray-700 text-base font-medium">Support:</span>
                <div className="mt-5 flex flex-col gap-2">
                    <Link href={"#"} className="text-2xl text-prim font-bold">+(084) 456-0789</Link>
                    <Link href={"#"} className="text-xl font-semibold">Support@example.com</Link>
                </div>
            </div>
        </div>

        <div className="mt-10 flex flex-col lg:flex-row items-center gap-10">
            <div className="w-full lg:max-w-[50%] rounded-md overflow-hiddden">
                <Image src={imageOne} alt="imageOne" width={400} height={300}  className="rounded-md w-full"/>
            </div>

            <form className="w-full lg:max-w-[50%]">

                <div className="flex flex-col md:flex-row items-center gap-5">
                    <div className="w-full flex flex-col gap-2">
                        <label className="text-base font-semibold">Full Name*</label>
                        <input type="text" className="w-full px-2 py-3 bg-white outline-none border border-gray-500 rounded-md" placeholder="Full Name"/>
                   </div>
                   <div className="w-full flex flex-col gap-2">
                        <label className="text-base font-semibold">Phone*</label>
                        <input type="tel" className="w-full px-2 py-3 bg-white outline-none border border-gray-500 rounded-md" placeholder="Phone"/>
                    </div>
                </div>


                <div className="mt-5 flex flex-col md:flex-row items-center gap-5">
                    <div className="w-full flex flex-col gap-2">
                        <label className="text-base font-semibold">Email Address*</label>
                        <input type="email" className="w-full px-2 py-3 bg-white outline-none border border-gray-500 rounded-md" placeholder="Email Address"/>
                   </div>
                   <div className="w-full flex flex-col gap-2">
                        <label className="text-base font-semibold">Subject*</label>
                        <input type="text" className="w-full px-2 py-3 bg-white outline-none border border-gray-500 rounded-md" placeholder="I Want To"/>
                    </div>
                </div>

       
                <div className="my-5 w-full flex flex-col gap-2">
                    <label className="text-base font-semibold">Your Message*</label>
                    <textarea  className="h-30 w-full px-2 py-3 bg-white outline-none border border-gray-500 rounded-md" placeholder="Your Message"></textarea>
                </div>

                <button className="px-5 py-3 rounded-md cursor-pointer border border-gray-500 bg-white text-black transition-all duration-500 hover:text-white hover:bg-prim hover:border-prim">Send Message</button>
               
            </form>
        </div>
      </div>
    </>
  );
}
