'use client'

import { FaBitcoin } from "react-icons/fa";
import { SiLitecoin } from "react-icons/si";
import { TbCoinMoneroFilled } from "react-icons/tb";
import { TbCoinPoundFilled } from "react-icons/tb";
import { TbCoinFilled } from "react-icons/tb";
import { TbCoinEuroFilled } from "react-icons/tb";
import { IoShieldCheckmark } from "react-icons/io5";
import { useState } from "react";
import React from "react";

export default function CardSection() {
    const card_style = "border-[1px] rounded-[27px] bg-[#111111] px-3 py-2";
    const blob_style = "border-[1px] hover:opacity-100 hover:border-white transition-all rounded-full w-[67px] h-[67px] opacity-50"
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="flex justify-center mt-20">
            <div
                className="grid grid-cols-3 gap-x-5 gap-y-4 w-[1200px]"
                style={{
                    gridTemplateRows: "265px 85px 300px",
                }}
            >
                {/* Row 1 */}
                <div className={`${card_style} row-span-2 overflow-hidden`}>
                    <div className="grid justify-center mt-3 gap-5 grid-cols-4 items-center scale-95">
                        {Array.from({ length: 16 }).map((_, index) => {
                            if (index === 4) {
                                return (
                                    <div
                                        key={index}
                                        className={`border-[1px] rounded-full w-[67px] h-[67px] hover:scale-110 transition-all border-white flex justify-center items-center`}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        <FaBitcoin size={"33"} className="text-white" />
                                    </div>
                                );
                            } else if (index === 1) {
                                return (
                                    <div
                                        key={index}
                                        className={`border-[1px] rounded-full w-[67px] h-[67px] hover:scale-110 transition-all border-white flex justify-center items-center`}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        <SiLitecoin size={"33"} className="text-white" />
                                    </div>
                                );

                            } else if (index === 10) {
                                return (
                                    <div
                                        key={index}
                                        className={`border-[1px] rounded-full w-[67px] h-[67px] hover:scale-110 transition-all border-white flex justify-center items-center`}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        <TbCoinMoneroFilled size={"33"} className="text-white" />
                                    </div>
                                );
                            } else if (index === 3) {
                                return (
                                    <div
                                        key={index}
                                        className={`border-[1px] rounded-full w-[67px] h-[67px] hover:scale-110 transition-all border-white flex justify-center items-center`}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        <TbCoinPoundFilled size={"33"} className="text-white" />
                                    </div>
                                );
                            } else if (index === 13) {
                                return (
                                    <div
                                        key={index}
                                        className={`border-[1px] rounded-full w-[67px] h-[67px] hover:scale-110 transition-all border-white flex justify-center items-center`}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        <TbCoinFilled size={"33"} className="text-white" />
                                    </div>
                                );
                            } else if (index === 15) {
                                return (
                                    <div
                                        key={index}
                                        className={`border-[1px] rounded-full w-[67px] h-[67px] hover:scale-110 transition-all border-white flex justify-center items-center`}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        <TbCoinEuroFilled size={"33"} className="text-white" />
                                    </div>
                                );
                            } else {
                                return (
                                    <div
                                        key={index}
                                        className={`${blob_style}`}
                                    />
                                );
                            }
                        })}

                        <div className="relative w-full h-full">
                            <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white  to-blue-200 mt-[50px]" />
                        </div>
                    </div>
                </div>
                <div className={`border-[1px] rounded-[27px] bg-[#111111] h-[260px] px-0 py-0 overflow-hidden`}>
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
                                                    backgroundImage: "linear-gradient(180.06deg, #D9D9D9 0.05%, #AECBFF 211.56%)"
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
                                <span className="text-white text-[17px]">Constant Positive Uptime</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-13">
                            {Array.from({ length: 80 }).map((_, index) => {
                                return (
                                    <div key={index} className="w-[30px] opacity-30 h-[30px] border"></div>
                                );
                            })}
                        </div>

                        <div className="relative w-full h-full">
                            <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[30px] mt-[10px]" />
                        </div>
                    </div>
                </div>
                <div className={`${card_style} overflow-hidden`}>
                    <div className="max-w-[10rem] px-3 py-2">
                        <a className="font-semibold tracking-tight leading-[3rem] text-[40px] w-full">We are { } available globally</a>
                    </div>

                    <div className="relative w-full h-full">
                        <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[-280px] mt-[-350px]" />
                    </div>
                </div>

                {/* Row 2 */}
                <div style={{
                    backgroundImage: "linear-gradient(101.34deg, #000000 -98.66%, #FFAAAA -59.52%, #7EACFF 104.64%)"
                }} className={`border-[1px] rounded-[27px] px-3 py-2`}>
                    <div className="flex justify-center items-center px-5 py-2">
                        <IoShieldCheckmark size="50" />
                        <span className="pl-5 opacity-80">Available and Specialized for your favorite
                            <a className="opacity-100 font-medium text-white"> Payment method</a></span>
                    </div>
                </div>
                <div className={`border-[1px] rounded-[27px] bg-[#111111] px-0 py-0 h-[10rem] overflow-hidden`}>
                    <div className="grid justify-center items-end">
                        <div className="flex justify-center w-full">
                            <div className="z-10 mr-120 p-0 relative">
                                <div className="mt-3 absolute border-[1px] rounded-[22px] bg-[#212121] h-20 w-70"></div>
                            </div>

                            <div className="z-10 flex justify-center w-full absolute mt-[100px]">
                                <span className="text-white text-[16px] max-w-[180px] text-center">We are available for your favorite game</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-16">
                            {Array.from({ length: 100 }).map((_, index) => {
                                return (
                                    <div key={index} className="w-[30px] opacity-30 h-[30px] border"></div>
                                );
                            })}
                        </div>

                        <div className="relative w-full h-full">
                            <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white to-blue-300 ml-[30px] mt-[10px]" />
                        </div>
                    </div>
                </div>

                {/* Row 3 */}
                <div className={`${card_style} col-span-2`}>
                    Card F
                </div>
                <div className={`border-[1px] rounded-[27px] bg-[#111111] px-3 py-2 h-[14rem] mt-19`}>
                    Card G
                </div>
            </div>
        </section>
    );
}
