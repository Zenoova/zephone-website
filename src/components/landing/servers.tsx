import { Section } from "@/components/site/section";
import { Marquee } from "@/components/ui/marquee";

const servers = ["Asterisk", "FreeSWITCH", "3CX", "Your carrier", "A hosted PBX", "Your own PBX", "Any standard SIP server", "UDP", "TCP", "TLS", "SRTP"];

/** A moving line of what ZePhone talks to: the point is that it works with the server the visitor already has. */
export function Servers() {
  return (
    <Section>
      <div className="flex flex-col items-center gap-5 py-9">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Works with the server you already have</p>
        <Marquee pauseOnHover className="[--duration:36s] [--gap:3rem] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          {servers.map((name) => (
            <span key={name} className="font-serif text-3xl text-foreground/70 whitespace-nowrap">
              {name}
            </span>
          ))}
        </Marquee>
      </div>
    </Section>
  );
}
