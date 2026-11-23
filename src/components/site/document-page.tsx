import { Section } from "@/components/site/section";

/** The frame of a text page (privacy, terms, support...): a narrow reading column between the rails. */
export function DocumentPage({ updated, children }: { updated?: string; children: React.ReactNode }) {
  return (
    <>
      <Section crosses={false} className="border-t-0">
        <div className="halo pointer-events-none absolute inset-x-0 top-0 h-64" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-6 pt-16 pb-6 sm:px-8 md:pt-24">
          {updated ? <p className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">Last updated {updated}</p> : null}
          {children}
        </div>
      </Section>
    </>
  );
}
