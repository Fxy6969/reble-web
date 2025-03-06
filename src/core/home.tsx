"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/button";

export default function HomeSection() {
    return (
        <section className="mx-auto flex flex-col items-center justify-center bg-[#111111] rounded-[27px] bg-clip-border overflow-hidden max-w-[97%] pt-[15vh] pb-[28vh]">
            <div className="relative w-full h-full">
                <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white  to-blue-200 mt-[550px]" />
                <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white  to-blue-200 ml-[1680px]" />
            </div>
            <h1 className="mt-5 text-center font-heading tracking-tight text-8xl font-medium">Cross-Globe</h1>
            <h1 className="text-center font-heading tracking-tight text-8xl font-medium">
                Modifications
            </h1>
            <p className="text-center text-muted-foreground pt-2 pb-5 max-w-sm">
                We process, provide and advertise your products with ease, enjoy safe and seamless
                transaction between payment methods.
            </p>
            <div className="grid grid-cols-2 gap-3">
                <Button
                    size="default"
                    asChild
                    variant="ghost"
                    className="cursor-pointer border-border border-[1px] rounded-full bg-[#1E1E1E]"
                >
                    <Link href="#" className="font-semibold">
                        Get Started
                    </Link>
                </Button>
                <Button
                    size="default"
                    asChild
                    className="cursor-pointer border-border border-[1px] rounded-full bg-foreground text-background font-semibold"
                >
                    <Link href="#" className="gap-1">
                        Learn More
                        <ArrowRight size={12} />
                    </Link>
                </Button>
            </div>
        </section>
    )
}