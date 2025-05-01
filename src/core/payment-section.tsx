"use client";

import Link from "next/link";
import { Button } from "@/components/button";
import { ArrowRight } from "lucide-react";

export default function PaymentSection() {
  return (
    <section className="flex justify-start items-start px-85">
      <div className="flex flex-col">
        <p className="font-medium text-center md:text-3 text-3xl pt-[2vh] pb-3">
          Along with your favorite Payment Method
        </p>
        <a className="opacity-50 font-normal">
          No Waiting, instantly recieve your product instantly.
          <br />
          No more waiting for your product just buy-play.
        </a>

        <div className="mt-2">
          <Button
            size="default"
            variant="ghost"
            asChild
            className="cursor-pointer border-border border-[1px] rounded-full bg-[#1E1E1E]"
          >
            <Link href="#" className="font-semibold gap-1">
              Get Started
              <ArrowRight size={12} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
