import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";

import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reble",
  description: "The best Modifications at the palm of your hand.",
  openGraph: {
    title: "Reble",
    description: "The best Modifications at the palm of your hand.",
    url: "https://reble.store",
    type: "website",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Reble thumbnail",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reble",
    description: "The best Modifications at the palm of your hand.",
    images: ["/thumbnail.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.className}>
      <body className={cn("scroll-smooth antialiased dark:bg-[#151515]")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
