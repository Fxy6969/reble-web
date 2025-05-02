import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";

const faqs = [
  {
    question: "Is my System supported?",
    answer:
      "System compatibility depends entirely on the specific product and its requirements, which are defined by the original developers or authors. We make it easy for you by clearly listing all necessary system requirements—including supported Windows versions, CPU specifications, and other technical needs—on each product page. This way, you’ll know exactly what’s needed before you make a purchase, helping you avoid any surprises. Always check this information carefully to ensure your system meets the criteria.",
  },
  {
    question: "Are the products malware?",
    answer:
      "Absolutely not. We only work with trusted and professional sellers who meet strict quality and security standards. Every product we offer comes from verified sources to ensure it's safe, legitimate, and free from malware. Your security is a top priority, and we take every step to make sure you're getting genuine, trustworthy software.",
  },
  {
    question: "Is my data safe and secure?",
    answer:
      "Absolutely. We take data protection seriously and use industry-standard security measures to keep your personal information safe.",
  },
  {
    question: "Will i get support on any issues i face with the product?",
    answer:
      "Yes, absolutely. Our support team is always available to help you with any issues or questions you may have regarding your product. Whether it’s installation, activation, or general troubleshooting, we're here to ensure everything runs smoothly. Your satisfaction is important to us, and we’re committed to providing prompt, friendly, and effective support whenever you need it.",
  },
];

export function FaqSection() {
  return (
    <section id="faq">
      <div className="px-4 md:px-6 w-full py-12 md:py-24 lg:py-32 scale-90 md:scale-100">
        <div className="text-center space-y-4 py-6 mx-auto">
          <div className="border rounded-2xl inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
            <AnimatedShinyText className="inline-flex items-center justify-center">
              <span>FaQ</span>{" "}
            </AnimatedShinyText>
          </div>
          <h1 className="text-[42px] font-medium mb-2 text-balance max-w-3xl mx-auto tracking-tighter">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl bg-[#111111] border transition-all hover:border-primary [&[data-state=open]]:border-primary"
              >
                <AccordionTrigger className="px-4 py-4 text-base sm:text-lg font-medium text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-sm sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
