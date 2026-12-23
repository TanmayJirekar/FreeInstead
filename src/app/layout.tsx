import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { AdFrame } from "@/components/ad-frame";
import { siteUrl } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "freeInstead - Find free alternatives",
    template: "%s | freeInstead",
  },
  description:
    "Find simple, useful free alternatives to paid tools.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AdFrame>{children}</AdFrame>
      </body>
    </html>
  );
}
