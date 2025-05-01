import Header from "@/core/header";
import HomeSection from "@/core/home";
import CardSection from "@/core/cards";
import SmallProductCardsSection from "@/core/small-product-cards-section";
import { FaqSection } from "@/core/faq-section";
import { Footer } from "@/core/footer";

import { StickyBanner } from "@/components/ui/sticky-banner";

// TODO: make the sticky banner take in messages from the api
export default function Home() {
  return (
    <>
      <div className="relative flex  w-full flex-col overflow-y-auto">
        <StickyBanner className="border-b bg-[#111111]">
          <p className="text-[14px] mx-0 max-w-[90%] text-white drop-shadow-md">
            👻 Use Code <a className="font-semibold">"REBLE-LAUNCH"</a> for 20%
            off of your next Purchase.{" "}
          </p>
        </StickyBanner>
      </div>
      <Header />
      <HomeSection />
      <CardSection />
      <SmallProductCardsSection />
      <FaqSection />
      <Footer />
    </>
  );
}
