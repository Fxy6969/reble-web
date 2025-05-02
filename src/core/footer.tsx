import { ChevronRightIcon } from "@radix-ui/react-icons";

type FooterLink = { id: number; title: string; url: string };

import { TextHoverEffect } from "@/components/ui/text-hover-effect";

const footerLinks: FooterLink[][] = [
  [
    { id: 1, title: "About", url: "#" },
    { id: 2, title: "Contact", url: "#" },
  ],
  [
    { id: 3, title: "Product", url: "#" },
    { id: 4, title: "Community", url: "#" },
  ],
  [{ id: 5, title: "Product Status", url: "#" }],
];
export function Footer() {
  return (
    <div className="px-7 md:px-10 bg-[#111111]">
      <div className="flex flex-col py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-start justify-start gap-y-5">
          <a href="#" className="flex items-center gap-x-2.5">
            <h1 className="text-xl font-bold text-neutral-900 dark:text-white">
              Reble
            </h1>
          </a>
          <p className="tracking-tight text-neutral-900 dark:text-white">
            Your trusted source for software modifications.
          </p>
          <p className="text-sm tracking-tight text-neutral-500 dark:text-neutral-400">
            All rights reserved. <br />
            Game names and logos are trademarks of their respective owners.{" "}
            <br />
            This site is not affiliated with or endorsed by any game publisher.
          </p>
        </div>
        <div className="pt-5 md:w-1/2">
          <div className="flex items-center justify-between gap-x-3 px-0 lg:px-10">
            {footerLinks.map((column, columnIndex) => (
              <ul key={columnIndex} className="flex flex-col gap-y-2">
                {column.map((link) => (
                  <li
                    key={link.id}
                    className="group inline-flex cursor-pointer items-center justify-start gap-1 text-[15px]/snug font-medium text-neutral-400 duration-200 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
                  >
                    <a href={link.url}>{link.title}</a>
                    <ChevronRightIcon className="h-4 w-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <div className="h-[10rem] md:h-[30rem] flex items-center justify-center">
        <TextHoverEffect text="REBLE" />
      </div>
    </div>
  );
}
