import Image from "next/image";

import { Section } from "@/components/site/section";
import { Marquee } from "@/components/ui/marquee";

// The servers and the platforms that ZePhone registers to, as logos. The artwork is in `public/logos/partners`, whatever its colours: the
// logos are all painted white on the dark page (a CSS filter), so that none of them shouts louder than the others. Product names and
// logos belong to their owners.

/** `h` is the height of the logo on the page, in px: set by eye, so that the wordmarks weigh the same. */
type Logo = { src: string; width: number; height: number; h: number };

/** A logo, a logo followed by its name (for the marks that have no wordmark), or just a name (until there is a logo). */
type Partner = { name: string; logo?: Logo; label?: string };

const partners: Partner[] = [
  { name: "Asterisk", logo: { src: "asterisk.svg", width: 24, height: 24, h: 28 }, label: "Asterisk" },
  { name: "FreePBX", logo: { src: "freepbx.png", width: 500, height: 167, h: 34 } },
  { name: "3CX", logo: { src: "3cx.svg", width: 450, height: 164, h: 30 } },
  { name: "Zenoova", logo: { src: "zenoova.svg", width: 501, height: 107, h: 26 } },
  { name: "FreeSWITCH", logo: { src: "freeswitch.png", width: 207, height: 56, h: 28 } },
  { name: "Kamailio", logo: { src: "kamailio.svg", width: 563, height: 244, h: 32 } },
  { name: "bluur.me", logo: { src: "bluur.svg", width: 930, height: 231, h: 30 } },
  { name: "OpenSIPS", logo: { src: "opensips.png", width: 703, height: 165, h: 30 } },
  { name: "Wazo", logo: { src: "wazo.svg", width: 780, height: 230, h: 30 } },
  { name: "wintoz.fr", label: "wintoz.fr" },
  { name: "Yeastar", logo: { src: "yeastar.svg", width: 380, height: 113, h: 30 } },
  { name: "Upcoop", logo: { src: "upcoop.svg", width: 1140, height: 279, h: 26 } },
  { name: "FRITZ!Box", logo: { src: "fritz.svg", width: 24, height: 24, h: 26 }, label: "FRITZ!Box" },
  { name: "Raspberry Pi", logo: { src: "raspberrypi.svg", width: 24, height: 24, h: 30 }, label: "Raspberry Pi" },
  { name: "OVHcloud", logo: { src: "ovh.svg", width: 24, height: 24, h: 26 }, label: "OVHcloud" },
];

function PartnerLogo({ partner }: { partner: Partner }) {
  const { name, logo, label } = partner;
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap text-foreground opacity-55 transition-opacity duration-200 hover:opacity-100">
      {logo ? (
        <Image
          src={`/logos/partners/${logo.src}`}
          alt={label ? "" : name}
          width={logo.width}
          height={logo.height}
          style={{ height: logo.h, width: "auto" }}
          className="max-w-none brightness-0 invert"
          unoptimized
        />
      ) : null}
      {label ? <span className="text-xl font-semibold tracking-tight">{label}</span> : null}
    </span>
  );
}

/** A moving line of what ZePhone talks to: the point is that it works with the server the visitor already has. */
export function Servers() {
  return (
    <Section>
      <div className="flex flex-col items-center gap-6 py-10">
        <p className="px-6 text-center font-mono text-xs tracking-widest text-muted-foreground uppercase">Works with the server you already have</p>
        <Marquee pauseOnHover className="w-full [--duration:48s] [--gap:4rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {partners.map((partner) => (
            <PartnerLogo key={partner.name} partner={partner} />
          ))}
        </Marquee>
        <p className="max-w-2xl px-6 text-center text-sm text-muted-foreground text-balance">
          Any standard SIP server will do: your own PBX, a hosted one or a carrier, over UDP, TCP or TLS, with SRTP.
          <span className="mt-1.5 block text-xs text-muted-foreground/70">Names and logos belong to their owners, and are shown only to say what ZePhone can register to.</span>
        </p>
      </div>
    </Section>
  );
}
