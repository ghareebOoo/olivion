"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HiBars3 } from "react-icons/hi2";
import { IoIosClose } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";

type props = {
  label: string;
  href?: string;
  dropDown?: { label: string; href: string }[];
};

export default function Header() {
  const navLinKs: props[] = useMemo(
    () => [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Services",
        href: "/services",
      },
      {
        label: "Projects",
        dropDown: [
          {
            label: "Projects",
            href: "/projects",
          },
          {
            label: "Projects Details",
            href: "/projects/1",
          },
        ],
      },
      {
        label: "Blog",
        dropDown: [
          {
            label: "Blog",
            href: "/blog",
          },
          {
            label: "Blog Details",
            href: "/blog/1",
          },
        ],
      },
      {
        label: "Pages",
        dropDown: [
          {
            label: "About",
            href: "/pages/about",
          },
          {
            label: "Team",
            href: "/pages/team",
          },
          {
            label: "Gallery",
            href: "/pages/gallery",
          },
          {
            label: "Contact",
            href: "/pages/contact",
          },
        ],
      },
    ],
    []
  );

  const [showNav, setShowNav] = useState<boolean>(false);
  const [showBg, setShowBg] = useState<boolean>(false);
  const [showDrop, setShowDrop] = useState<number | null>(null);

  useEffect(() => {
    const hdandleScroll = () => {
      if (window.scrollY > 200) {
        setShowBg(true);
      } else {
        setShowBg(false);
      }
    };

    window.addEventListener("scroll", hdandleScroll);

    return () => {
      window.removeEventListener("scroll", hdandleScroll);
    };
  }, []);

  return (
    <>
      <div
        className={`bg-white ${
          showBg ? "bg-white shadow-md" : "bg-transparent"
        } w-full z-50 fixed top-0`}
      >
        <div className="px-4 md:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-audiowide text-4xl">
              Oli<span className="text-prim">vion</span>
            </h1>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {navLinKs.map((link, index) =>
              link.href ? (
                <Link
                  key={index}
                  href={link.href}
                  className="text-xl font-golosText font-bold text-black hover:text-prim transition-all duration-700"
                >
                  {link.label}
                </Link>
              ) : (
                <div key={index} className="relative z-50">
                  <button className="peer group cursor-pointer flex items-center gap-1 text-xl font-golosText font-bold text-black hover:text-prim transition-all duration-700">
                    {link.label}
                    <IoIosArrowUp className="cursor-pointer text-2xl text-black group-hover:rotate-180 group-hover:text-prim transition-all duration-700" />
                  </button>
                  <div className="p-4 flex flex-col gap-2 min-w-[200px] min-h-20 rounded-md z-50 absolute top-7 left-0 bg-white shadow-md invisible opacity-0 hover:opacity-100 hover:visible peer-hover:visible peer-hover:opacity-100 transition-all duration-700">
                    {link.dropDown?.map((link, index) => (
                      <Link key={index} href={link.href} className="text-xl font-semibold transition-all duration-500 hover:text-prim">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-base text-black font-medium">
                Call Us Now
              </span>
              <Link
                className="text-prim font-semibold text-xl"
                href={"tel:01140872874"}
              >
                01140872874
              </Link>
            </div>
            <Link
              href={"/contact"}
              className="cursor-pointer bg-prim border border-prim text-white w-fit px-5 py-3 rounded-full hover:text-black hover:bg-transparent transition-all duration-300"
            >
              Get a Quote!
            </Link>
          </div>

          <div
            onClick={() => {
              setShowNav(!showNav);
              setShowDrop(null);
            }}
            className="cursor-pointer block lg:hidden"
          >
            {showNav ? (
              <IoIosClose className="text-4xl text-black" />
            ) : (
              <HiBars3 className="text-4xl text-black" />
            )}
          </div>
        </div>
      </div>

      <div
        className={`overflow-hidden px-4 md:px-8 py-4 lg:hidden ${
          showNav ? "h-full" : "h-0"
        } top-[72px] transition-all duration-500 w-full bg-white fixed z-50`}
      >
        <div
          className={`${
            showNav ? "opacity-100" : "opacity-0"
          } flex flex-col gap-4`}
        >
          {navLinKs.map((link, index) =>
            link.href ? (
              <Link
                onClick={()=> setShowNav(false)}
                key={index}
                href={link.href}
                className="h-12 py-2.5 px-5 border border-gray-700 rounded-md text-xl font-golosText font-bold text-black hover:text-prim transition-all duration-700"
              >
                {link.label}
              </Link>
            ) : (
              <div
                key={index}
                className={`relative group z-50 border border-gray-700 rounded-md`}
              >
                <button className="py-2.5 px-5 cursor-pointer w-full flex items-center justify-between text-xl font-golosText font-bold text-black group-hover:text-prim transition-all duration-700">
                  {link.label}
                  <IoIosArrowUp
                    onClick={() =>
                      setShowDrop(showDrop === index ? null : index)
                    }
                    className={`${
                      showDrop === index ? "rotate-180" : ""
                    } cursor-pointer text-2xl text-blackgroup-hover:text-prim transition-all duration-700`}
                  />
                </button>
                <div
                  className={`transition-all duration-700 ${
                    showDrop === index
                      ? "opacity-100 max-h-[300px]"
                      : "opacity-0 max-h-0"
                  }`}
                >
                  <div
                    className={`border-t border-gray-700 p-5 flex flex-col gap-2 bg-gray-200`}
                  >
                    {link.dropDown?.map((link, index) => (
                      <Link onClick={()=> setShowNav(false)} key={index} href={link.href} className="text-xl">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
}
