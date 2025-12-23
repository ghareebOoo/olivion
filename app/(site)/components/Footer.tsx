import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <div className='relative bg-[url("/images/footer-bg.jpg")] bg-cover bg-center bg-no-repeat'>
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative px-4 md:px-8 py-16">
        <div className="flex flex-col xl:flex-row justify-between gap-16">

          <div className="w-full flex flex-col md:flex-row xl:justify-between gap-8 ">
            <div>
              <h1 className="font-audiowide text-4xl">
                Oli<span className="text-prim">vion</span>
              </h1>
              <div className="mt-5 flex flex-col gap-4">
                <p className="max-w-[360px] text-gray-200 font-medium text-xl">
                  We transform your vision into beautifully crafted spaces.
                </p>
                <p className="max-w-[360px] text-gray-200 font-medium text-xl">
                  5609 E Sprague Ave, Spokane Valley, WA 99212, USA
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                About Us
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Services
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Gallery
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Our Team
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Blog
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="w-full flex flex-col md:flex-row xl:justify-between gap-8 ">

            <div className="flex flex-col gap-2">
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Our Projects
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Partners
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Partners Program
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Affiliate Program
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Terms & Conditions
              </Link>
              <Link
                href={"#"}
                className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim"
              >
                Support Center
              </Link>
            </div>

            <div>
              <Link href={"#"} className="text-2xl text-prim font-bold">+(084) 456-0789</Link>
              <div className="mt-5 flex flex-col gap-4">
                <Link href={"#"} className="text-xl font-medium text-gray-200 ">Support@example.com</Link>
                <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
                  <Link href={"#"} className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim">Facebook</Link>
                  <Link href={"#"} className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim">Instagram</Link>
                  <Link href={"#"} className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim">Youtube</Link>
                  <Link href={"#"} className="w-fit text-xl font-golosText text-gray-200 font-semibold transition-all duration-300 hover:text-prim">Twitter</Link>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="mt-12 w-full h-px bg-gray-200"></div>

        <p className="mt-5 text-center text-gray-200 font-semibold text-basee">© Copyright 2025. All Rights Reserved By <Link href={"/https://github.com/ghareebOoo"}><span className="text-black text-2xl">GhareebOo</span></Link></p>
      </div>
    </div>
  );
}
