"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/button";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { LineShadowText } from "@/components/magicui/line-shadow-text";

import { TermsDialog } from "@/components/terms-dialog";

export default function HomeSection() {
  return (
    <section className="relative mx-auto flex flex-col items-center justify-center bg-[#111111] rounded-[27px] bg-clip-border overflow-hidden max-w-[95%] md:max-w-[97%] pt-[15vh] pb-[28vh] scale-95 md:scale-100">
      <TermsDialog forceShow />
      <div className="relative w-full h-full">
        <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white  to-blue-200 mt-[550px]" />
        <div className="size-64 [filter:blur(100px)] absolute aspect-auto bg-gradient-to-r from-white  to-blue-200 ml-[550px] sm:ml-[700px] md:ml-[900px] lg:ml-[1180px] 2xl:ml-[1680px]" />
      </div>
      <div
        className={cn(
          "relative overflow-hidden scale-90 md:scale-100 group rounded-full border border-black/5 bg-neutral-100 text-base text-white transition-all ease-in hover:cursor-pointer hover:bg-neutral-200 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-800"
        )}
      >
        <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-white">
          <div className="flex items-center gap-x-1">
            <span className="flex items-center">
              We bring the best Catalog{" "}
            </span>
          </div>
        </AnimatedShinyText>
      </div>
      <h1 className="mt-5 text-center font-heading tracking-tight text-6xl md:text-8xl font-medium">
        Cross-Globe
      </h1>
      <h1 className="text-center font-heading tracking-tight text-6xl md:text-8xl font-medium">
        <LineShadowText className="italic" shadowColor={"white"}>
          Modifications
        </LineShadowText>
      </h1>
      <p className="text-center text-muted-foreground pt-2 pb-5 max-w-sm text-[15px] md:text-1xl">
        Discover and explore the best modifications, with a safe and secure
        transaction, from Reble.{" "}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <Button
          size="default"
          variant="ghost"
          asChild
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

      {/* 
      <div className="bottom-20 absolute">
        <SpinningText>scroll down • scroll down •</SpinningText>
      </div> */}
    </section>
  );
}
