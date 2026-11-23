import Image from "next/image";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { MacWindow } from "@/components/landing/mac-window";
import { Section, SectionHeading } from "@/components/site/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { cn } from "@/lib/utils";

function Row({ label, title, body, points, visual, flip = false, id }: { label: string; title: ReactNode; body: string; points: string[]; visual: ReactNode; flip?: boolean; id?: string }) {
  return (
    <Section id={id}>
      <div className="grid md:grid-cols-2">
        <div className={cn("flex flex-col justify-center gap-8 px-6 py-16 sm:px-12 md:py-24", flip && "md:order-2 md:border-l md:border-line")}>
          <BlurFade inView>
            <SectionHeading label={label} title={title} align="left">
              {body}
            </SectionHeading>
          </BlurFade>
          <BlurFade inView delay={0.1}>
            <ul className="flex flex-col gap-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80 sm:text-base">
                  <Check className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </BlurFade>
        </div>
        <div className={cn("dots relative flex items-center justify-center overflow-hidden px-6 py-14 sm:px-12 md:py-20", !flip && "md:border-l md:border-line")}>
          <div className="halo pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <BlurFade inView delay={0.15} className="relative w-full">
            {visual}
          </BlurFade>
        </div>
      </div>
    </Section>
  );
}

const em = (text: string) => <em className="text-muted-foreground">{text}</em>;

export function Features() {
  return (
    <>
      <Row
        id="directory"
        label="Directory"
        title={<>Every directory, {em("one search.")}</>}
        body="Your contacts, your company's LDAP or Active Directory, Microsoft 365 and the contacts of your phone, in one list. Callers are shown by name when the number matches one person."
        points={["Local contacts, favourites and groups", "LDAP, Active Directory and Microsoft 365 as sources", "Device contacts: read-only, and only if you allow it", "Every number is callable in one tap"]}
        visual={<MacWindow src="/shots/mac-contact.webp" alt="A contact of the directory, with its numbers, and the buttons to call, copy or transfer." className="rounded-xl border border-line-strong shadow-2xl" sizes="(min-width: 768px) 560px, 100vw" />}
      />
      <Row
        id="statistics"
        flip
        label="Call quality"
        title={<>Know why a {em("call sounds bad.")}</>}
        body="Jitter, round trip, lost packets and buffers, with a reading in plain words of where a dropout comes from: your network, the server, or your device."
        points={["Statistics of the sound, once per second", "A plain-words diagnosis, not a wall of numbers", "Jitter and round trip drawn over the call", "Opus and G.711, with SRTP encryption"]}
        visual={
          <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-2xl">
            <Image src="/shots/call-stats.webp" alt="The advanced statistics of a call: codec, jitter, round trip, lost packets and a plain-words reading." width={1000} height={1727} sizes="(min-width: 768px) 384px, 100vw" className="block h-auto w-full" />
            <BorderBeam size={180} duration={9} colorFrom="#ffffff" colorTo="#7c8cff" />
          </div>
        }
      />
      <Row
        id="orbs"
        label="Voices"
        title={<>Give every call {em("a voice.")}</>}
        body="Fourteen living orbs follow the real audio level of your call. Pick the one that suits you."
        points={["14 orbs, each one drawn live as the call goes on", "They move with the sound, so you can see the call breathe", "A picker in the settings to choose yours"]}
        visual={
          <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl">
            <Image src="/shots/card-orbpicker.webp" alt="The orb picker: a row of living orbs, one selected." width={1200} height={522} sizes="(min-width: 768px) 512px, 100vw" className="block h-auto w-full" />
          </div>
        }
      />
      <Row
        id="faces"
        flip
        label="Accounts"
        title={<>Every line has {em("a face.")}</>}
        body="Connect several accounts at once, from the office line to your provider. Each one gets a little companion with its live status, so you always know which line is ready."
        points={["Several accounts registered at the same time", "A clear status with the SIP code when something is wrong", "Choose the line you call from, in one tap", "Port and transport (UDP, TCP or TLS) per account"]}
        visual={
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl">
            <Image src="/shots/card-accounts.webp" alt="The list of accounts, each with its own little face and its status." width={1200} height={824} sizes="(min-width: 768px) 448px, 100vw" className="block h-auto w-full" />
          </div>
        }
      />
    </>
  );
}
