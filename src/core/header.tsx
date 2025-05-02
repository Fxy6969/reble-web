"use client";

import { Button } from "@/components/button";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TermsDialog } from "@/components/terms-dialog";
import { useState } from "react";

import { NavItem } from "@/components/nav-item";

export default function Header() {
  const [showTerms, setShowTerms] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-[100] mx-auto flex items-center justify-between py-4 gap-[40px] max-w-[96%] scale-90 md:scale-100">
        {/* Left Logo - flex-1 to match other sections */}
        <div className="hidden flex-1 md:flex justify-start">
          <Link href="/" className="flex items-center">
            <span className="font-heading text-xl font-medium">Reble</span>
          </Link>
        </div>

        {/* Absolutely Centered Navigation */}
        <div className="flex-1 flex justify-center">
          <div className="bg-[#1E1E1E] rounded-full border-[1px] py-[0.3rem] pl-4 pr-1 shadow-[...]">
            <nav className="items-center gap-5 flex">
              <div className="items-center flex justify-center gap-5">
                <NavItem href="/home" size={0} label="Home" />
                <NavItem href="/products" size={0} label="Products" />
                <NavItem href="/faq" size={0} label="FAQ" />
                <NavItem href="/community" size={0} label="Community" />
              </div>
              <div className="flex gap-2 pl-5">
                <DropdownMenu>
                  <DropdownMenuTrigger className="hover:cursor-pointer bg-transparent border-[1px] rounded-full py-1 flex justify-center items-center gap-1 px-2 hover:bg-white/5">
                    <span className="text-[12px] font-medium hover:cursor-pointer">
                      Policies
                    </span>
                    <ArrowDown size={10} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-[#111111]/80 backdrop-blur-xl border-neutral-800">
                    <DropdownMenuItem
                      className="text-neutral-200 focus:bg-white/10 focus:text-white cursor-pointer"
                      onClick={() => (window.location.href = "/privacy-policy")}
                    >
                      Privacy Policy
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-neutral-200 focus:bg-white/10 focus:text-white cursor-pointer"
                      onClick={() =>
                        (window.location.href = "/purchase-policy")
                      }
                    >
                      Purchase Policy
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-neutral-200 focus:bg-white/10 focus:text-white cursor-pointer"
                      onClick={() => setShowTerms(true)}
                    >
                      Terms of Service
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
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

        <div className="hidden flex-1 md:flex justify-end">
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
      <TermsDialog forceShow={showTerms} />
    </>
  );
}
