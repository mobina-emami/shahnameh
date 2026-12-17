import type { Metadata } from "next";
import { HeroScene } from "@/components/home/HeroScene";
import { EraSection } from "@/components/home/EraSection";
import { AudioSection } from "@/components/home/AudioSection";
import { SearchInvite } from "@/components/home/SearchInvite";

export const metadata: Metadata = {
  title: { absolute: "شاهنامه | سفری به جهان فردوسی" },
  description:
    "شاهنامهٔ فردوسی در سه دوران اسطوره‌ای، پهلوانی و تاریخی، همراه با گفتارهای دکتر محمدجعفر محجوب.",
};

export default function Home() {
  return (
    <>
      <main id="main" className="flex-1">
        <HeroScene />
        <EraSection />
        <AudioSection />
        <SearchInvite />
      </main>
    </>
  );
}
