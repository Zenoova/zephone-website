import { ArrowUpRight } from "lucide-react";

import { MacWindow } from "@/components/landing/mac-window";
import { Brand } from "@/components/site/icons";
import { LinkButton } from "@/components/site/link-button";
import { DownloadButton } from "@/components/site/download-button";
import { Section } from "@/components/site/section";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { site } from "@/lib/site";

/**
 * The first screen, after sketch.com: a big serif headline on the left, the promise and the download button of the visitor's device on
 * the right, and below them the window of the Mac application, tilted back, which straightens and grows as the page scrolls.
 */
export function Hero() {
  return (
    <Section crosses={false} className="border-t-0">
      <div className="halo pointer-events-none absolute inset-x-0 top-0 h-[34rem]" aria-hidden="true" />
      <ContainerScroll
        titleComponent={
          <div className="grid items-end gap-8 px-3 pt-14 text-left md:grid-cols-[1.35fr_1fr] md:gap-16 md:px-4 md:pt-24">
            <h1 className="font-serif text-[clamp(3rem,8.5vw,6.5rem)] leading-[0.95] tracking-tight text-balance">
              Your SIP line,
              <br />
              <em className="text-muted-foreground not-italic [font-style:italic]">on every device.</em>
            </h1>
            <div className="flex flex-col items-start gap-6 pb-2">
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
                ZePhone is a softphone that connects to <span className="text-foreground">your own PBX or provider</span>. One directory, calls in their own window, plain-words
                statistics. Nothing to sign up for.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <DownloadButton size="lg" />
                <LinkButton href={site.repoUrl} external variant="secondary" size="lg">
                  <Brand name="github" className="size-4" />
                  Source code
                  <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
                </LinkButton>
              </div>
              <p className="font-mono text-xs text-muted-foreground">macOS · Windows · Linux · iPhone · iPad · Android</p>
            </div>
          </div>
        }
      >
        <MacWindow src="/shots/mac-directory.webp" alt="The directory of ZePhone on a Mac: one search over your contacts, your company's LDAP and Microsoft 365." priority />
      </ContainerScroll>
    </Section>
  );
}
