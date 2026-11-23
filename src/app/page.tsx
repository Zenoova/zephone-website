import { Bento, Stats } from "@/components/landing/bento";
import { Cta } from "@/components/landing/cta";
import { Everywhere } from "@/components/landing/everywhere";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { PrivateByDesign } from "@/components/landing/private";
import { Servers } from "@/components/landing/servers";

export default function Home() {
  return (
    <>
      <Hero />
      <Servers />
      <Features />
      <Bento />
      <Everywhere />
      <PrivateByDesign />
      <Stats />
      <Faq />
      <Cta />
    </>
  );
}
