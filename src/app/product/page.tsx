import Header from "@/core/header";
import ProductPage from "@/core/product-page/product-page";

import { StickyBanner } from "@/components/ui/sticky-banner";

// TODO: make the sticky banner take in messages from the api
export default function ProductPageFunction() {
  return (
    <>
      <div className="relative flex w-full flex-col overflow-y-auto">
        <StickyBanner className="border-b bg-[#111111]">
          <p className="text-[14px] mx-0 max-w-[90%] text-white drop-shadow-md">
            👻 Use Code <a className="font-semibold">"REBLE-LAUNCH"</a> for 20%
            off of your next Purchase.{" "}
          </p>
        </StickyBanner>
      </div>
      <Header />
      <ProductPage />
    </>
  );
}
