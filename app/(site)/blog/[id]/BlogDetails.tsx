import React from "react";

import blogsData from "../../../../jsonData/BlogsData.json";
import Link from "next/link";
import { FaGreaterThan } from "react-icons/fa6";
import Image from "next/image";

import blogDet1 from "../../../../public/images/Blog-detail-1.jpg";
import blogDet2 from "../../../../public/images/Blog-detail-2.jpg";
import quote from "../../../../public/images/quote.png";
import Newsletter from "../../components/Newsletter";

export default function BlogDetails({ id }: { id: string }) {
  const myBlog = blogsData.find((item) => item.id === id);

  if (!myBlog) {
    return (
      <div className="py-24 px-4 md:px-8 text-prim flex flex-col justify-center items-center">
        <h1 className="text-4xl md:text-6xl mt-10">Blog Not Found!</h1>
        <div className="flex items-center gap-5 mt-3">
          <Link
            href={"/blog"}
            className="text-white bg-prim hover:text-prim text-xl transition-all duration-300 mt-5 border border-gray-300 px-4 py-2 rounded hover:bg-white"
          >
            Back To Blogs
          </Link>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className='relative before:absolute before:content-[""] before:bg-black/20 before:inset-0 py-24 px-4 md:px-8 bg-[url("/images/page-bg.jpg")] bg-cover bg-no-repeat bg-center'>
        <div className="mt-4 relative flex flex-col justify-center items-center gap-4">
          <h2 className="text-2xl md:text-4xl lg:text-6xl text-white font-semibold">
            Blog Details
          </h2>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Home
            </Link>{" "}
            <FaGreaterThan className="text-2xl text-white" />{" "}
            <Link
              href="/blog"
              className="text-gray-100 text-2xl transition-all duration-500 hover:text-prim"
            >
              Blogs
            </Link>{" "}
            <FaGreaterThan className="hidden md:block text-2xl text-white" />{" "}
            <span className="hidden md:block md:text-base lg:text-2xl text-gray-100">
              {myBlog.title}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8">
        <div className="w-full flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:max-w-[70%]">
            <div>
              <p className="text-gray-400 mb-4">
                <span className="bg-prim px-4 py-1 rounded-full text-white mr-3">
                  {myBlog.tag}
                </span>{" "}
                by{" "}
                <span className="text-prim font-semibold">
                  {myBlog.postby}
                </span>{" "}
                - <span>{myBlog.date}</span>
              </p>
              <h2 className="text-2xl md:text-4xl lg:text-6xl mb-3">{myBlog.title}</h2>
              <p className="text-gray-500 font-golosText">
                {myBlog.desc}
              </p>
            </div>
            <div className="rounded-md overflow-hidden mt-10">
              <Image
                src={myBlog.imageDte}
                alt={myBlog.title}
                width={1000}
                height={600}
                className="w-full h-auto rounded-md"
              />
            </div>
            <p className="text-gray-500 font-golosText mt-5 text-base">
              Modern interior design is all about creating a sleek, functional,
              and aesthetically pleasing space that reflects contemporary
              living. Whether you’re updating a single room or redesigning your
              entire home, incorporating modern interior design principles can
              bring a fresh, sophisticated, and elegant ambiance. With an
              emphasis on minimalism, clean lines, open spaces, and smart
              functionality, modern interior design.
            </p>
            <h3 className="text-2xl md:text-4xl lg:text-6xl my-5">
              Understanding the Funamentals
            </h3>
            <p className="text-gray-500 font-golosText text-base">
              Start by eliminating unnecessary items and embracing a “less is
              more” approach. Instead of filling every corner with furniture and
              décor, choose a few statement pieces that enhance the aesthetic of
              room. Neutral tones, monochromatic palettes, and sleek, simple
              furniture contribute to the clean and uncluttered look of a modern
              home. This style often incorporates natural light, innovative
              materials, and a harmonious balance between form and function.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
              <Image
                src={blogDet1}
                alt="blogDet1"
                className="w-full h-full rounded-md"
              />
              <Image
                src={blogDet2}
                alt="blogDet2"
                className="w-full h-full rounded-md"
              />
            </div>
            <h4 className="text-2xl md:text-4xl lg:text-6xl my-5">
              Exploring Design Styles
            </h4>
            <p className="text-gray-500 font-golosText text-base">
              Modern interior design prioritizes furniture that is both
              aesthetically pleasing and highly functional. Look for
              multi-purpose furniture such as extendable dining tables, sofa
              beds, or modular shelving units that provide storage solutions
              while maintaining a sleek look. Additionally, investing in
              ergonomic seating and workspaces enhances comfort and
              practicality, especially for home offices.
            </p>
            <div className="my-5">
              <div className="bg-[#efebe8] rounded-md flex flex-col justify-center items-center text-center px-10 py-8">
                <Image src={quote} alt="quote" className="rounded-md" />
                <p className="text-base md:text-2xl mb-3">
                  “Modern interior design transforms ordinary spaces
                  extraordinary environments. The core principle of modern
                  design is “less is more,” focusing on simplicity and the
                  elimination of clutter.”
                </p>
                <h5 className="text-2xl md:text-4xl lg:text-6xl font-bold">Aaliyah Brown</h5>
              </div>
            </div>
            <h6 className="text-2xl md:text-4xl lg:text-6xl my-5">
              Bringing Modern Interior Design
            </h6>
            <p className="text-gray-500 text-base">
              Incorporating these modern interior design tips, you can transform
              your home into a stylish, functional, and comfortable haven.
              Whether you’re making small updates or going for a full
              renovation, focusing on minimalism, smart technology, natural
              elements, and functional and enhance the modern look.
            </p>
          </div>
          <div className="w-full lg:max-w-[30%] sticky top-20 left-0 h-full">
            <h2 className="text-2xl font-bold">Categories</h2>
            <div className='mt-5 flex flex-col gap-2'>
                <h2 className='font-golosText text-xl hover:text-prim cursor-pointer transition-all duration-300 font-semibold border-b border-gray-500 pb-2'>Accessories</h2>
                <h2 className='font-golosText text-xl hover:text-prim cursor-pointer transition-all duration-300 font-semibold border-b border-gray-500 pb-2'>Electrical & Lighting</h2>
                <h2 className='font-golosText text-xl hover:text-prim cursor-pointer transition-all duration-300 font-semibold border-b border-gray-500 pb-2'>Home Appliance</h2>
                <h2 className='font-golosText text-xl hover:text-prim cursor-pointer transition-all duration-300 font-semibold border-b border-gray-500 pb-2'>Power Tools</h2>
                <h2 className='font-golosText text-xl hover:text-prim cursor-pointer transition-all duration-300 font-semibold border-b border-gray-500 pb-2'>Uncategorized</h2>
                <h2 className='font-golosText text-xl hover:text-prim cursor-pointer transition-all duration-300 font-semibold border-b border-gray-500 pb-2'>Ware Accessories</h2>
            </div>

            <div className="mt-10">
                <h3 className="text-2xl font-semibold">Recent Posts</h3>
                <div className='mt-5 flex flex-col gap-4'>
                {blogsData.slice(0,4).map((blog , index)=>(
                  <Link key={index} href={`/blog/${blog.id}`}>
                    <div className='flex flex-col lg:flex-row gap-2'>
                      <Image src={blog.image} alt={blog.title} width={150} height={150} className='w-full lg:w-[150px] object-cover rounded-md'/>
                      <div className='flex flex-col'>
                        <h4 className='text-xl font-golosText text-gray-400 hover:text-prim cursor-pointer font-semibold transition-all duration-300'>{blog.title}</h4>
                        <p className='text-base font-medium'>{blog.date}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Newsletter />
      </div>
    </>
  );
}
