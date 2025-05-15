"use client";

import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { Button } from "@/components/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SmallProductCardsSection() {
  const defaultStyle =
    "px-5 w-[420px] h-[88px] rounded-[18px] border bg-cover bg-center bg-no-repeat hover:border-white hover:border-[0.1px] hover:scale-102 transition-all duration-300 ease-in-out hover:cursor-pointer";
  const tagStyle =
    "backdrop-blur-2xl w-max text-[11px] rounded-[7] border flex items-center justify-center p-0.5 px-2";

  return (
    <section className="bg-[#111111] py-10">
      <div className="justify-center text-center items-center mb-5 ">
        <div className="backdrop-blur-xl border rounded-2xl inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
          <AnimatedShinyText className="inline-flex items-center justify-center">
            <span>What does Reble provide?</span>{" "}
          </AnimatedShinyText>
        </div>
        <h1 className="font-medium text-center md:text-5xl text-2xl pt-[2vh] pb-5 mb-2 text-balance max-w-3xl mx-auto tracking-tighter">
          Our most popular products
        </h1>
      </div>

      <div className="flex justify-center items-center scale-90 xl:scale-100">
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-4">
          <div className={`${defaultStyle} bg-[url('/rust.png')]`}>
            <div className="flex justify-between items-center h-full">
              <div className="flex-col items-center justify-start h-full mt-6">
                <p className="text-white text-4xl font-semibold">Rust</p>

                <div className="flex gap-2 mt-[1]">
                  <div className={tagStyle}>
                    <span className="text-blue-400 font-semibold">
                      Internal
                    </span>
                  </div>
                  <div className={tagStyle}>
                    <span className="text-yellow-400 font-semibold">
                      External
                    </span>
                  </div>

                  {/* TODO: use live data for this */}
                  <div className="flex justify-center items-center">
                    <span className="opacity-50 text-[12px]">2 Products</span>
                  </div>
                </div>
              </div>

              <div className="flex-col justify-end items-center">
                <p className="text-white text-[14px] font-normal">
                  Starting from
                </p>
                {/* TODO: use Live data for this */}
                <div className="flex justify-center items-center">
                  <p className="text-white text-2xl font-semibold">4.99€</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${defaultStyle} bg-[url('/fortnite.png')]`}>
            <div className="flex justify-between items-center h-full">
              <div className="flex-col items-center justify-start h-full mt-6">
                <p className="text-white text-4xl font-semibold">Fortnite</p>

                <div className="flex gap-2 mt-[1]">
                  <div className={tagStyle}>
                    <span className="text-blue-400 font-semibold">
                      Internal
                    </span>
                  </div>
                  <div className={tagStyle}>
                    <span className="text-yellow-400 font-semibold">
                      External
                    </span>
                  </div>

                  {/* TODO: use live data for this */}
                  <div className="flex justify-center items-center">
                    <span className="opacity-50 text-[12px]">2 Products</span>
                  </div>
                </div>
              </div>

              <div className="flex-col justify-end items-center">
                <p className="text-white text-[14px] font-normal">
                  Starting from
                </p>
                {/* TODO: use Live data for this */}
                <div className="flex justify-center items-center">
                  <p className="text-white text-2xl font-semibold">4.99€</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${defaultStyle} bg-[url('/valorant.png')]`}>
            <div className="flex justify-between items-center h-full">
              <div className="flex-col items-center justify-start h-full mt-6">
                <p className="text-white text-4xl font-semibold">Valorant</p>

                <div className="flex gap-2 mt-[1]">
                  <div className={tagStyle}>
                    <span className="text-blue-400 font-semibold">
                      Internal
                    </span>
                  </div>
                  <div className={tagStyle}>
                    <span className="text-yellow-400 font-semibold">
                      External
                    </span>
                  </div>

                  {/* TODO: use live data for this */}
                  <div className="flex justify-center items-center">
                    <span className="opacity-50 text-[12px]">2 Products</span>
                  </div>
                </div>
              </div>

              <div className="flex-col justify-end items-center">
                <p className="text-white text-[14px] font-normal">
                  Starting from
                </p>
                {/* TODO: use Live data for this */}
                <div className="flex justify-center items-center">
                  <p className="text-white text-2xl font-semibold">4.99€</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${defaultStyle} bg-[url('/spoofer.png')]`}>
            <div className="flex justify-between items-center h-full">
              <div className="flex-col items-center justify-start h-full mt-6">
                <p className="text-white text-4xl font-semibold">Spoofer</p>

                <div className="flex gap-2 mt-[1]">
                  <div className={tagStyle}>
                    <span className="text-blue-400 font-semibold">Temp</span>
                  </div>
                  <div className={tagStyle}>
                    <span className="text-yellow-400 font-semibold">Perm</span>
                  </div>

                  {/* TODO: use live data for this */}
                  <div className="flex justify-center items-center">
                    <span className="opacity-50 text-[12px]">2 Products</span>
                  </div>
                </div>
              </div>

              <div className="flex-col justify-end items-center">
                <p className="text-white text-[14px] font-normal">
                  Starting from
                </p>
                {/* TODO: use Live data for this */}
                <div className="flex justify-center items-center">
                  <p className="text-white text-2xl font-semibold">4.99€</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${defaultStyle} bg-[url('/apex.png')]`}>
            <div className="flex justify-between items-center h-full">
              <div className="flex-col items-center justify-start h-full mt-6">
                <div className="inline-flex justify-end gap-1 items-end">
                  <p className="text-white text-4xl font-semibold">Apex</p>
                  <p className="text-white text-1xl font-semibold">Legends</p>
                </div>
                <div className="flex gap-2 mt-[1]">
                  <div className={tagStyle}>
                    <span className="text-blue-400 font-semibold">
                      Internal
                    </span>
                  </div>
                  <div className={tagStyle}>
                    <span className="text-yellow-400 font-semibold">
                      External
                    </span>
                  </div>

                  {/* TODO: use live data for this */}
                  <div className="flex justify-center items-center">
                    <span className="opacity-50 text-[12px]">2 Products</span>
                  </div>
                </div>
              </div>

              <div className="flex-col justify-end items-center">
                <p className="text-white text-[14px] font-normal">
                  Starting from
                </p>
                {/* TODO: use Live data for this */}
                <div className="flex justify-center items-center">
                  <p className="text-white text-2xl font-semibold">4.99€</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${defaultStyle} bg-[url('/cs2.png')]`}>
            <div className="flex justify-between items-center h-full">
              <div className="flex-col items-center justify-start h-full mt-6">
                <p className="text-white text-4xl font-semibold">
                  Counter-Strike
                </p>
                <div className="flex gap-2 mt-[1]">
                  <div className={tagStyle}>
                    <span className="text-blue-400 font-semibold">
                      Internal
                    </span>
                  </div>
                  <div className={tagStyle}>
                    <span className="text-yellow-400 font-semibold">
                      External
                    </span>
                  </div>

                  {/* TODO: use live data for this */}
                  <div className="flex justify-center items-center">
                    <span className="opacity-50 text-[12px]">2 Products</span>
                  </div>
                </div>
              </div>

              <div className="flex-col justify-end items-center">
                <p className="text-white text-[14px] font-normal">
                  Starting from
                </p>
                {/* TODO: use Live data for this */}
                <div className="flex justify-center items-center">
                  <p className="text-white text-2xl font-semibold">4.99€</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center scale-90 md:scale-100 text-[12px] opacity-50 mt-3">
        <span>
          Game names and logos are trademarks of their respective owners. This
          site is not affiliated with or endorsed by any game publisher.
        </span>
      </div>

      <div className="flex justify-center items-center mt-5">
        <div className="grid grid-cols-2 gap-3">
          <Button
            size="default"
            variant="ghost"
            asChild
            className="cursor-pointer border-border border-[1px] rounded-full bg-[#1E1E1E]"
          >
            <Link href="/product" className="font-semibold">
              Browse All Products
            </Link>
          </Button>
          <Button
            size="default"
            asChild
            className="cursor-pointer border-border border-[1px] rounded-full bg-foreground text-background font-semibold"
          >
            <Link href="#" className="gap-1">
              Community
              <ArrowRight size={12} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
