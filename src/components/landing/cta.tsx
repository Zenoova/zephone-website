import Link from "next/link";

import { DownloadButton } from "@/components/site/download-button";
import { Section, SectionHeading } from "@/components/site/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { GridPattern } from "@/components/ui/grid-pattern";

/** The last word of the page: the download button of the visitor's device, and the way to every other platform. */
export function Cta() {
  return (
    <Section>
      <div className="relative flex flex-col items-center gap-9 overflow-hidden px-6 py-24 text-center sm:px-12 md:py-32">
        <GridPattern width={56} height={56} className="absolute inset-0 fill-white/[0.015] stroke-white/10 [mask-image:radial-gradient(520px_circle_at_center,white,transparent)]" />
        <div className="halo pointer-events-none absolute inset-0" aria-hidden="true" />
        <BlurFade inView className="relative">
          <SectionHeading title={<>Take your line <em className="text-muted-foreground">with you.</em></>}>
            Free, with nothing to sign up for. Bring your server and your credentials, and make your first call in a minute.
          </SectionHeading>
        </BlurFade>
        <BlurFade inView delay={0.1} className="relative flex flex-wrap items-center justify-center gap-3">
          <DownloadButton size="lg" />
          <Link href="/download" className="rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            Other platforms
          </Link>
        </BlurFade>
      </div>
    </Section>
  );
}
