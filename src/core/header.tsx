"use client";

import { Button } from "@/components/button";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { FaDiscord } from "react-icons/fa";

import { NavItem } from "@/components/nav-item";

export default function Header() {
  return (
    <header className="sticky top-0 z-[100] mx-auto flex items-center justify-between py-4 gap-[40px] max-w-[96%]">
      {/* Left Logo - flex-1 to match other sections */}
      <div className="flex-1 flex justify-start">
        <Link href="/" className="flex items-center">
          <span className="font-heading text-xl font-medium">Reble</span>
        </Link>
      </div>

      {/* Absolutely Centered Navigation */}
      <div className="flex-1 flex justify-center">
        <div className="bg-[#1E1E1E] rounded-full border-[1px] py-[0.3rem] pl-4 pr-1 shadow-[...]">
          <nav className="items-center gap-5 flex">
            <div className="items-center md:flex justify-center gap-5">
              <NavItem href="/home" size={0} label="Home" />
              <NavItem href="/products" size={0} label="Products" />
              <NavItem href="/faq" size={0} label="FAQ" />
              <NavItem href="/community" size={0} label="Community" />
            </div>
            <div className="flex gap-2 pl-5">
              <div className="bg-transparent border-[1px] rounded-full py-1 flex justify-center items-center gap-1 px-2">
                <NavItem href="/policies" size={0} label="Policies" />
                <ArrowDown size={10} />
              </div>
              <div className="border-[1px] rounded-full py-1 flex justify-center items-center gap-1 bg-foreground text-background px-2">
                <a href="/">
                  <FaDiscord
                    className="transition-all hover:opacity-70"
                    size={13}
                  />
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>

      <div className="flex-1 flex justify-end">
        <div className="items-center md:flex text-background">
          <Button
            size="sm"
            asChild
            variant="ghost"
            className="text-[#FFFFFF] bg-transparent border-[1px]"
          >
            <Link
              href="#"
              className="cursor-pointer text-[#FFFFFF] text-[14px]"
            >
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
