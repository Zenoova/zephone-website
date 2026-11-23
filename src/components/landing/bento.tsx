import { AudioWaveform, Contact, Layers, LockKeyhole, Mic, Moon, Orbit, Smartphone, SmilePlus, Stethoscope, type LucideIcon } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/utils";

const tiles: { icon: LucideIcon; title: string; text: string; span?: string }[] = [
  { icon: Contact, title: "One directory", text: "Your contacts, LDAP and Microsoft 365 in one list.", span: "lg:col-span-2" },
  { icon: Stethoscope, title: "Statistics in plain words", text: "A call sounds bad? ZePhone tells you where it comes from." },
  { icon: Orbit, title: "Living voice orbs", text: "Fourteen of them, that follow the sound of the call." },
  { icon: SmilePlus, title: "A face for every account", text: "A little companion with the live status of the line." },
  { icon: LockKeyhole, title: "TLS and SRTP", text: "Server certificates are always verified. Your passwords stay in the system keychain.", span: "lg:col-span-2" },
  { icon: Layers, title: "Several accounts", text: "Register them all, and pick the line to call from." },
  { icon: AudioWaveform, title: "Opus HD voice", text: "Wideband sound, with G.711 as the universal fallback." },
  { icon: Mic, title: "Recordings that stay", text: "Kept on your device only. Easy to turn off." },
  { icon: Moon, title: "Light and dark", text: "Follows your system, or stays the way you like it." },
  { icon: Smartphone, title: "Native navigation", text: "The system tab bar on iPhone, Material on Android, a dock on computers." },
];

/** The ten things that set ZePhone apart, in a grid whose hairlines are the gaps between its tiles. */
export function Bento() {
  return (
    <Section id="features">
      <div className="px-6 pt-16 pb-12 sm:px-12 md:pt-24">
        <BlurFade inView>
          <SectionHeading label="Everything in one softphone" title={<>Built for work, <em className="text-muted-foreground">not just for dialling.</em></>}>
            The things a plain SIP phone leaves out, and the ones it should never get wrong.
          </SectionHeading>
        </BlurFade>
      </div>
      <div className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((tile, index) => (
          <BlurFade key={tile.title} inView delay={0.04 * index} className={cn("bg-background", tile.span)}>
            <div className="group flex h-full min-h-48 flex-col gap-3 p-6 transition-colors hover:bg-surface sm:p-8">
              <tile.icon className="size-5 text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden="true" />
              <h3 className="mt-auto text-lg font-medium tracking-tight">{tile.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{tile.text}</p>
            </div>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}

const stats = [
  { value: 14, label: "voice orbs" },
  { value: 6, label: "kinds of devices" },
  { value: 3, label: "transports: UDP, TCP, TLS" },
  { value: 0, label: "accounts to create with us" },
];

/** A line of numbers, counted up as it comes into view. */
export function Stats() {
  return (
    <Section>
      <dl className="grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="order-1 font-serif text-6xl tracking-tight tabular-nums">
              <NumberTicker value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
