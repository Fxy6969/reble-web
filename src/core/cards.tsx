"use client";

import { BsShieldFillCheck } from "react-icons/bs";
import { useState } from "react";
import React from "react";

import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";

export default function CardSection() {
  const card_style = "border-[1px] rounded-[27px] bg-[#111111] px-3 py-2";
  const blob_style =
    "border-[1px] hover:opacity-100 hover:border-white transition-all rounded-full w-[67px] h-[67px] opacity-50";

  return (
    <section className="justify-center mt-20 mb-20">
      <div className="justify-center text-center items-center mb-5">
        <div className="backdrop-blur-xl border rounded-2xl inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
          <AnimatedShinyText className="inline-flex items-center justify-center">
            <span>Why should you choose Reble?</span>{" "}
          </AnimatedShinyText>
        </div>
        <h1 className="font-medium text-center md:text-5xl text-2xl pt-[2vh] pb-3 mb-2 text-balance max-w-3xl mx-auto tracking-tighter  ">
          Reasons on why we are reliable
        </h1>
      </div>

      <div className="flex-col xl:flex justify-center items-center scale-90 xl:scale-100">
        <div
          className="md:grid sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 md:gap-x-5 gap-y-4 xl:w-[1200px]"
          style={{
            gridTemplateRows: "265px 85px 300px",
          }}
        >
          {/* Row 1 */}
          <div
            className={`border-[1px] rounded-[27px] bg-[#111111] px-0 py-0 row-span-2 overflow-hidden`}
          >
            <div className="flex justify-center items-center ">
              <div className="w-max h-max scale-110">
                <img src="lock.png" />
              </div>
            </div>
          </div>
          <div
            className={`border-[1px] rounded-[27px] bg-[#111111] my-5 md:my-0 h-[260px] px-0 py-0 overflow-hidden`}
          >
            <div className="grid justify-center items-end mt-20">
              <div className="flex justify-center w-full">
                <div className="inline-flex justify-center mt-2 items-center absolute z-10 gap-[6px]">
                  {Array.from({ length: 10 }).map((_, index) => (
                    <React.Fragment key={index}>
                      {index >= 5 ? (
                        <div className="transition-all hover:scale-110 bg-[#AECBFF] w-[23px] h-[60px] rounded-[5px]" />
                      ) : (
                        <div
                          style={{
                            backgroundImage:
                              "linear-gradient(180.06deg, #D9D9D9 0.05%, #AECBFF 211.56%)",
                          }}
                          className="w-[23px] transition-all hover:scale-110 h-[60px] rounded-[5px]"
                        />
                      )}
                      {index % 6 === 0 && (
                        <div className="flex flex-col items-center relative transition-all hover:scale-110">
                          <div className="bg-[#44FF7C] w-[1px] h-[79px] rounded-[5px]" />
                          <div className="bg-[#44FF7C] rounded-[90px] w-[5px] h-[5px] absolute"></div>
                        </div>
                      )}

                      {index % 4 === 3 && (
                        <div className="flex flex-col items-center relative transition-all hover:scale-110">
                          <div className="bg-[#C7FF44] w-[1px] h-[79px] rounded-[5px]" />
                          <div className="bg-[#C7FF44] rounded-[1.5px] w-[5px] h-[5px] absolute"></div>
                        </div>
                      )}

                      {index % 4 === 1 && (
                        <div className="transition-all flex flex-col items-center relative hover:scale-110">
                          <div className="bg-[#FF4447] w-[1px] h-[79px] rounded-[5px]" />
                          <div className="bg-[#FF4447] rounded-full w-[5px] h-[5px] absolute"></div>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="z-10 flex justify-center w-full absolute m-[122px]">
                  <span className="text-white text-[17px]">
                    Constant Positive Uptime
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-15 lg:grid-cols-17 md:grid-cols-13">
                {Array.from({ length: 80 }).map((_, index) => {
                  return (
                    <div
                      key={index}
                      className="w-[30px] opacity-30 h-[30px] border"
                    ></div>
                  );
                })}
              </div>

              <div className="relative w-full h-full">
                <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[30px] mt-[10px]" />
              </div>
            </div>
          </div>
          <div
            className={`border-[1px] rounded-[27px] bg-[#111111] h-[260px] my-5 md:my-0 px-0 py-0 overflow-hidden`}
          >
            <div className="max-w-[11rem] px-5 py-4">
              <a className="font-semibold tracking-tight leading-[3rem] text-[40px] w-full">
                We are {} available worldwide
              </a>
            </div>

            <video
              className="w-[800px] scale-[2.5] ml-[150px] pointer-events-none"
              autoPlay
              loop
              playsInline
              webkit-playsinline="true"
              muted
            >
              <source
                src="holographic-earth-with-dynamic-lines.webm"
                type="video/webm"
              />
            </video>

            <div className="relative w-full h-full">
              <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[-280px] mt-[-550px]" />
            </div>

            <div className="relative w-full h-full">
              <div className="size-64 [filter:blur(100px)] opacity-60 absolute aspect-auto bg-gradient-to-r from-blue-100 to-blue-300 ml-[250px] mt-[-450px]" />
            </div>
          </div>

          {/* Row 2 */}
          <div
            style={{
              backgroundImage:
                "linear-gradient(101.34deg, #000000 -98.66%, #FFAAAA -59.52%, #7EACFF 104.64%)",
            }}
            className={`border-[1px] hidden xl:block rounded-[27px] px-3 py-2`}
          >
            <div className="flex justify-center items-center px-5 py-2">
              <BsShieldFillCheck size="50" />
              <span className="pl-5 opacity-80">
                Available and Specialized for your favorite
                <a className="opacity-100 font-medium text-white">
                  {" "}
                  Payment method
                </a>
              </span>
            </div>
          </div>
          <div
            className={`border-[1px] rounded-[27px] bg-[#111111] px-0 py-0 h-[10rem] overflow-hidden`}
          >
            <div className="grid justify-center items-end">
              <div className="flex justify-center w-full">
                <div className="z-10 mr-120 p-0 relative">
                  <div className="mt-2 absolute border-[1px] rounded-[20px] bg-[#212121] h-22 w-[22rem]">
                    <img
                      className="z-10 lg:ml-[-5px] ml-4 mt-[6px] scale-84 lg:scale-100"
                      alt="img"
                      src="/games.png"
                    />
                  </div>
                </div>

                <div className="z-10 flex justify-center absolute mt-[100px]">
                  <span className="text-white text-[16px] max-w-[180px] text-center">
                    We are available for your favorite game
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-16">
                {Array.from({ length: 100 }).map((_, index) => {
                  return (
                    <div
                      key={index}
                      className="w-[30px] opacity-30 h-[30px] border"
                    ></div>
                  );
                })}
              </div>

              <div className="relative w-full h-full">
                <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[30px] mt-[10px]" />
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div
            className={`${card_style} hidden xl:block col-span-2 overflow-hidden`}
          >
            <div className="backdrop-blur-4xl w-full h-full">
              <div className="z-10 scale-85 p-0 relative">
                <img className="absolute" src="dashboard.png" />
              </div>

              <a className="absolute text-[13px] ml-[295px] mt-[16rem]">
                Seamless and Instant Transactions
              </a>

              <div className="relative w-full h-full">
                <div className="size-100 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[190px] mt-[240px]" />
              </div>
            </div>
          </div>
          <div
            className={`border-[1px] rounded-[27px] hidden xl:block bg-[#111111] h-[14rem] my-5 md:my-0 md:mt-19 overflow-hidden`}
          >
            <div className="z-10 ml-[17rem] scale-120 p-0 relative">
              <img className="absolute" src="image.png" />
            </div>

            <div className="max-w-[14rem] px-5 py-8">
              <a className="font-semibold tracking-tight leading-[3rem] text-[40px] w-full">
                Everything you will ever need
              </a>
            </div>

            <div className="relative w-full h-full">
              <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[-180px] mt-[-450px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
