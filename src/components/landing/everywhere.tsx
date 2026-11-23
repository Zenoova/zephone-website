import Image from "next/image";
import Link from "next/link";

import { PlatformIcon } from "@/components/site/icons";
import { Section, SectionHeading } from "@/components/site/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { platformNames, platforms } from "@/lib/device";

const phones = [
  { src: "/shots/ios-directory.webp", alt: "The directory on an iPhone, with the native tab bar.", className: "-rotate-6 translate-y-8" },
  { src: "/shots/ios-call.webp", alt: "A call on an iPhone, with its voice orb.", className: "z-10 scale-110" },
  { src: "/shots/ios-incoming.webp", alt: "An incoming call on an iPhone.", className: "rotate-6 translate-y-8" },
];

/** Every screen of the visitor: three phones side by side, and a way into the download page of each platform. */
export function Everywhere() {
  return (
    <Section id="everywhere" innerClassName="overflow-hidden">
      <div className="halo pointer-events-none absolute inset-x-0 top-0 h-80" aria-hidden="true" />
      <div className="relative px-6 pt-16 sm:px-12 md:pt-24">
        <BlurFade inView>
          <SectionHeading label="Everywhere you work" title={<>One softphone, <em className="text-muted-foreground">every screen.</em></>}>
            The same application on your Mac, your PC, your Linux machine, your iPhone, your iPad and your Android phone. On iPhone, it uses the system tab bar in Liquid Glass.
          </SectionHeading>
        </BlurFade>
        <div className="mx-auto mt-14 flex max-w-3xl items-start justify-center gap-3 sm:gap-6">
          {phones.map((phone) => (
            <BlurFade key={phone.src} inView className={`relative w-1/3 ${phone.className}`}>
              <div className="overflow-hidden rounded-[1.6rem] border border-line-strong bg-black p-1 shadow-2xl sm:rounded-[2.4rem] sm:p-1.5">
                <Image src={phone.src} alt={phone.alt} width={800} height={1738} sizes="(min-width: 768px) 240px, 33vw" className="block h-auto w-full rounded-[1.3rem] sm:rounded-[2rem]" />
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
      <div className="relative mt-16 grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {platforms.map((platform) => (
          <Link key={platform} href={`/download/${platform}`} className="group flex flex-col items-center gap-3 bg-background px-4 py-8 transition-colors hover:bg-surface">
            <PlatformIcon platform={platform} className="size-7 text-muted-foreground transition-colors group-hover:text-foreground" />
            <span className="text-sm font-medium">{platformNames[platform]}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
