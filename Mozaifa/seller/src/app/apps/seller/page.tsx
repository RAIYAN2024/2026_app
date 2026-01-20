"use client";
import Hero from "@/components/Hero/page";
import ScrollToTop from "react-scroll-to-top";
import Features from "@/components/Features/page";
import Header from "@/components/Header/page";
import { ArrowUp } from "lucide-react";

export default function SellerSetup() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <ScrollToTop
        smooth
        className="flex items-center justify-center bg-black! text-white! rounded-full! right-2!"
        component={<ArrowUp />}
      />
    </main>
  );
}
