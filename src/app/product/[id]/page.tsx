"use client";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/core/product-page/products";
import Header from "@/core/header";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Footer } from "@/core/footer";

import { StickyBanner } from "@/components/ui/sticky-banner";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ProductDetailPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return notFound();
  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  // Utility to get subscription options as an array of strings
  const subscriptionOptions = Array.isArray(product.subscription)
    ? product.subscription
    : product.subscription
    ? Object.keys(product.subscription)
    : [];

  const [selectedSubscription, setSelectedSubscription] = useState(
    subscriptionOptions.length > 0 ? subscriptionOptions[0] : null
  );

  const [selectedType, setSelectedType] = useState<"image" | "youtube">(
    "image"
  );

  // Get YouTube video ID from product.youtube or use default
  let youtubeId = product.youtube;
  if ("youtube" in product && typeof product.youtube === "string") {
    const match = product.youtube.match(
      /(?:v=|youtu\.be\/|embed\/)([\w-]{11})/
    );
    if (match && match[1]) {
      youtubeId = match[1];
    } else if (/^[\w-]{11}$/.test(product.youtube)) {
      youtubeId = product.youtube;
    }
  }

  // Compute the price based on the selected subscription
  let displayPrice = product.price;
  if (
    !Array.isArray(product.subscription) &&
    product.subscription &&
    selectedSubscription
  ) {
    displayPrice =
      (product.subscription as Record<string, number>)[selectedSubscription] ??
      product.price;
  }

  return (
    <>
      <div>
        <div className="relative flex w-full flex-col overflow-y-auto">
          <StickyBanner className="border-b bg-[#111111]">
            <p className="text-[14px] mx-0 max-w-[90%] text-white drop-shadow-md">
              👻 Use Code <a className="font-semibold">"REBLE-LAUNCH"</a> for
              20% off of your next Purchase.{" "}
            </p>
          </StickyBanner>
        </div>
        <Header />
        <div className="flex px-92">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/product">Products</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{product.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <div className="flex justify-center">
          <div>
            {/* Left: Images vertically */}
            <div className="flex justify-center">
              <div className="grid grid-cols-1 gap-2 items-center md:w-3/4 mt-5">
                {/* Images */}
                {product.images?.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`thumb-${i}`}
                    className={`w-30 h-20 cursor-pointer transition-all object-cover hover:border-neutral-200 rounded border mb-2 ${
                      selectedType === "image" && selectedImage === img
                        ? "border-neutral-400"
                        : "border-neutral-700"
                    }`}
                    onClick={() => {
                      setSelectedImage(img);
                      setSelectedType("image");
                    }}
                  />
                ))}
                {/* YouTube thumbnail */}
                <img
                  src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                  alt="YouTube thumbnail"
                  className={`w-23 h-20 object-cover flex items-center justify-center bg-black cursor-pointer rounded border mb-2 ${
                    selectedType === "youtube"
                      ? "border-neutral-400"
                      : "border-neutral-700"
                  }`}
                  onClick={() => setSelectedType("youtube")}
                />
              </div>
            </div>
          </div>
          {/* Right: Info */}
          <div className="max-w-[760px] bg-[#232329] rounded-lg overflow-hidden mt-5">
            {selectedType === "image" ? (
              <img
                src={selectedImage}
                alt="selected"
                className="object-contain w-full h-full"
              />
            ) : (
              <div className="w-full rounded-lg overflow-hidden">
                <iframe
                  width="770"
                  height="550"
                  src={`https://www.youtube.com/embed/${youtubeId}`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="rounded-lg border border-neutral-800"
                ></iframe>
              </div>
            )}
          </div>
          <div className="flex flex-col px-5 py-5 gap-2">
            <span className="text-4xl font-bold text-white mt-2">
              {product.name}
            </span>
            <div className="top-3 left-3 z-20 grid grid-cols-3 gap-2 mt-1">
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

              {product.tags?.includes("external") && (
                <span className="inline-flex items-center bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
                  <span className="w-2 h-2 me-1 bg-blue-500 rounded-full"></span>
                  External
                </span>
              )}

              {product.tags?.includes("internal") && (
                <span className="inline-flex items-center bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
                  <span className="w-2 h-2 me-1 bg-blue-500 rounded-full"></span>
                  Internal
                </span>
              )}

              {product.systems?.includes("win10") && (
                <span className="inline-flex items-center bg-blue-100 text-white text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-[#0e0d0d] dark:text-white-300">
                  <span className="w-2 h-2 me-1 bg-white rounded-full"></span>
                  Windows 10
                </span>
              )}

              {product.systems?.includes("win11") && (
                <span className="inline-flex items-center bg-blue-100 text-white text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-[#0e0d0d] dark:text-white-300">
                  <span className="w-2 h-2 me-1 bg-white rounded-full"></span>
                  Windows 11
                </span>
              )}

              {product.systems?.includes("amd") && (
                <span className="inline-flex items-center bg-blue-100 text-white text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-[#0e0d0d] dark:text-white-300">
                  <span className="w-2 h-2 me-1 bg-white rounded-full"></span>
                  AMD
                </span>
              )}

              {product.systems?.includes("intel") && (
                <span className="inline-flex items-center bg-blue-100 text-white text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-[#0e0d0d] dark:text-white-300">
                  <span className="w-2 h-2 me-1 bg-white rounded-full"></span>
                  Intel
                </span>
              )}
            </div>
            <span className="text-3xl font-semibold text-white mt-2">
              €{displayPrice?.toLocaleString()}
            </span>

            {/* list subscription selection by Button */}
            <span className="text-sm text-gray-400 mt-2">Subscriptions</span>
            <div className="grid grid-cols-3 gap-2">
              {subscriptionOptions.map((sub) => (
                <Button
                  key={sub}
                  variant={selectedSubscription === sub ? undefined : "outline"}
                  className={`cursor-pointer mr-2 mb-2 ${
                    selectedSubscription === sub
                      ? "border-white"
                      : "bg-[#111111] hover:bg-[#222222]"
                  }`}
                  onClick={() => setSelectedSubscription(sub)}
                >
                  {sub}
                </Button>
              ))}
            </div>
            {(!subscriptionOptions || subscriptionOptions.length === 0) && (
              <span className="text-sm text-gray-400">
                No subscriptions available
              </span>
            )}

            <Button className="cursor-pointer mt-2 text-white hover:bg-[#222222] transition-all duration-300 bg-[#111111] border">
              Purchase
            </Button>
            <Button className="cursor-pointer mt-2 text-[#111111] hover:bg-[#d4d4d4] transition-all duration-300 bg-[#ffffff] border">
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
