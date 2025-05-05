import React from "react";
import { Button } from "./button";
import { FaShoppingCart, FaWindows } from "react-icons/fa";
import Link from "next/link";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  images: string[];
  description?: string;
  tags?: string[];
  status?: string;
  subscriptionsCount?: number;
  category?: string;
  systems?: string[];
  href?: string;
};

export function ProductCard({
  product,
  href,
}: {
  product: Product;
  href?: string;
}) {
  const tagStyle =
    "p-[1px] px-2 rounded-[8px] flex items-center justify-center border-2";

  const cardContent = (
    <div className="transition-all hover:border-[#6e6e6e] border-1 rounded-[18px] bg-[#111111] h-[350px] w-[490px] overflow-hidden flex flex-col relative">
      <div className="absolute top-3 left-3 z-20 grid grid-cols-2 gap-2">
        {product.tags?.includes("undetected") && (
          <span className="inline-flex items-center bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300">
            <span className="w-2 h-2 me-1 bg-green-500 rounded-full"></span>
            Undetected
          </span>
        )}
        {product.tags?.includes("detected") && (
          <span className="inline-flex items-center bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-red-900 dark:text-red-300">
            <span className="w-2 h-2 me-1 bg-red-500 rounded-full"></span>
            Detected
          </span>
        )}
        {product.tags?.includes("updating") && (
          <span className="inline-flex items-center bg-red-100 text-orange-700 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-yellow-400 dark:text-yellow-900">
            <span className="w-2 h-2 me-1 bg-orange-400 rounded-full"></span>
            Updating
          </span>
        )}
      </div>
      <div className="transition-all hover:border-[#6e6e6e] border-1 rounded-[18px] bg-[#111111] h-[350px] w-[490px] overflow-hidden flex flex-col relative">
        {/* Background Image */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to top, rgba(17,17,17,1) 0%, rgba(17,17,17,0.1) 40%)",
          }}
        />
      </div>
      <div className="absolute inset-0 z-20 p-3 flex flex-col justify-between">
        {/* <div className="text-gray-200 text-[14px] font-semibold flex gap-2">
          {product.tags?.includes("external") && (
            <span className={tagStyle}>External</span>
          )}
          {product.tags?.includes("windows") && (
            <span className={tagStyle}>Windows</span>
          )}
        </div> */}
        <div className="font-bold text-white text-[30px] mt-auto">
          {product.name}
        </div>
        <div className="relative flex items-center justify-between gap-2 w-full">
          <Button
            variant={"outline"}
            className="cursor-pointer bg-[#131313] hover:bg-[#181818] w-full text-white py-2 px-4 rounded-[10px] mt-2"
          >
            Purchase
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant={"outline"}
              className="cursor-pointer bg-[#d6d6d6] hover:bg-[#ffffff] text-[#111111] hover:text-[#111111] py-2 px-4 rounded-[10px] mt-2"
            >
              <FaShoppingCart />
            </Button>
            <span
              className={`text-[24px] font-semibold${
                typeof product.subscriptionsCount !== "number" ||
                product.subscriptionsCount === 0
                  ? " mt-3"
                  : " -mt-1"
              }`}
            >
              {product.price}€
            </span>
          </div>
        </div>
        {typeof product.subscriptionsCount === "number" &&
          product.subscriptionsCount > 0 && (
            <span className="absolute right-3 bottom-3 text-[10px] text-nowrap text-white/70">
              {product.subscriptionsCount}{" "}
              {product.subscriptionsCount === 1
                ? "subscription"
                : "subscriptions"}
            </span>
          )}
        {/* <div className="text-gray-200 font-semibold mt-2">${product.price}</div> */}
      </div>
    </div>
  );

  return href ? (
    <Link
      href={href}
      className="block focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {cardContent}
    </Link>
  ) : (
    cardContent
  );
}
