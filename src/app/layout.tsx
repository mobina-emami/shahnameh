import type { Metadata } from "next";
import { Vazirmatn, Lalezar, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/nav/SiteHeader";
import { SiteFooter } from "@/components/nav/SiteFooter";
import { MoodLayer } from "@/components/fx/MoodLayer";

// UI text: Vazirmatn, a clear Persian sans with full weight range.
const vazirmatn = Vazirmatn({
  variable: "--ff-ui",
  subsets: ["arabic", "latin"],
  display: "swap",
});

// Display headings: Lalezar, a heavy expressive Persian display face.
const lalezar = Lalezar({
  variable: "--ff-display",
  weight: "400",
  subsets: ["arabic", "latin"],
  display: "swap",
});

// Poetry quotations only. Noto Nastaliq Urdu is the only free Nastaliq on
// Google Fonts; its letterforms lean Urdu, so it is used sparingly.
const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--ff-nastaliq",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "شاهنامه | سفری به جهان فردوسی",
    template: "%s | شاهنامه",
  },
  description:
    "روایت تصویری و شنیداری شاهنامهٔ فردوسی بر پایهٔ گفتارهای دکتر محمدجعفر محجوب.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${lalezar.variable} ${nastaliq.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
        <MoodLayer />
      </body>
    </html>
  );
}
