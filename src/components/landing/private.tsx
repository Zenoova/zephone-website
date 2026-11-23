import { Activity, EyeOff, KeyRound, ShieldCheck, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { Brand } from "@/components/site/icons";
import { Section, SectionHeading } from "@/components/site/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { site } from "@/lib/site";

const points: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: KeyRound, title: "Passwords in the keychain", text: "Kept in the system keychain on Apple devices and in protected storage on Android. Never in clear text." },
  { icon: ShieldCheck, title: "Certificates always verified", text: "ZePhone refuses a server whose certificate it cannot verify. There is no switch to turn that off." },
  { icon: EyeOff, title: "No account, no ads", text: "Nothing to sign up for with us, no advertising identifier, nothing sold." },
  { icon: Activity, title: "Diagnostics you control", text: "Crash reports and anonymous usage counts can be turned off. They never carry numbers, names or call content." },
];

export function PrivateByDesign() {
  return (
    <Section id="privacy">
      <div className="grid md:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col justify-center gap-6 px-6 py-16 sm:px-12 md:py-24">
          <BlurFade inView>
            <SectionHeading label="Private by design" title={<>Your calls go to <em className="text-muted-foreground">your server.</em></>} align="left">
              Signalling and audio travel between your device and the SIP server you chose. We do not run a server that sees them.
            </SectionHeading>
          </BlurFade>
          <BlurFade inView delay={0.1}>
            <Link href="/privacy" className="inline-flex w-fit items-center gap-2 rounded-lg border border-line-strong px-3.5 py-2 text-sm transition-colors hover:bg-surface">
              Read the privacy policy
            </Link>
          </BlurFade>
        </div>
        <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2 md:border-t-0 md:border-l">
          {points.map((point, index) => (
            <BlurFade key={point.title} inView delay={0.05 * index} className="bg-background">
              <div className="flex h-full flex-col gap-3 p-6 sm:p-8">
                <point.icon className="size-5 text-muted-foreground" aria-hidden="true" />
                <h3 className="font-medium tracking-tight">{point.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{point.text}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
      <div className="hatch flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-line px-6 py-5 text-sm text-muted-foreground">
        <Brand name="github" className="size-4" />
        <span>
          Built on the open-source <span className="text-foreground">Baresip</span> engine, and shared with every version.
        </span>
        <a href={site.repoUrl} className="text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-foreground">
          Read the source
        </a>
      </div>
    </Section>
  );
}
