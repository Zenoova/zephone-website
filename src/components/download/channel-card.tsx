import { ArrowUpRight, Download, Package, Store } from "lucide-react";

import Badge from "@/components/arc/badge/badge";
import Button from "@/components/arc/button/button";
import { CodeBlock } from "@/components/download/code-block";
import { LinkButton } from "@/components/site/link-button";
import type { Channel, ChannelKind } from "@/lib/channels";

const kinds: Record<ChannelKind, { label: string; icon: typeof Store }> = {
  store: { label: "Store", icon: Store },
  manager: { label: "Package manager", icon: Package },
  direct: { label: "Direct download", icon: Download },
};

/**
 * One way to get ZePhone: what it is, whether it is open yet, and what to run or press. Before it is open, the card still shows what it
 * will offer, dimmed, so the visitor knows what to expect.
 */
export function ChannelCard({ channel }: { channel: Channel }) {
  const kind = kinds[channel.kind];
  const soon = channel.state === "soon";
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-line bg-surface/60 p-5 sm:p-6" aria-labelledby={`channel-${channel.id}`}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-background text-muted-foreground">
            <kind.icon className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 id={`channel-${channel.id}`} className="text-base font-medium tracking-tight">
              {channel.name}
            </h3>
            <p className="text-sm text-muted-foreground">{channel.summary}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge size="sm">{kind.label}</Badge>
          {soon ? (
            <Badge size="sm" tone="warning" dot>
              Coming soon
            </Badge>
          ) : null}
        </div>
      </header>

      {soon ? (
        <p className="rounded-lg border border-dashed border-line-strong px-3.5 py-2.5 text-sm text-muted-foreground">
          {channel.kind === "store" ? "The listing is ready and waits for its first version." : "It becomes available with the first release. Here is how it will work."}
        </p>
      ) : null}

      {channel.actions.length > 0 ? (
        <div className={soon ? "flex flex-col gap-3 opacity-55" : "flex flex-col gap-3"}>
          <div className="flex flex-wrap gap-2">
            {channel.actions.map((action) =>
              action.type !== "link" ? null : soon ? (
                <Button key={action.label} variant="secondary" disabled>
                  {action.label}
                </Button>
              ) : (
                <LinkButton key={action.label} href={action.href} external={action.external} variant="primary" size="md">
                  {action.label}
                  <ArrowUpRight className="size-4 opacity-70" aria-hidden="true" />
                </LinkButton>
              ),
            )}
          </div>
          {channel.actions.map((action, index) => (action.type === "command" ? <CodeBlock key={index} lines={action.lines} label={action.label ?? "Terminal"} /> : null))}
        </div>
      ) : null}

      {channel.note ? <p className="text-xs leading-relaxed text-muted-foreground">{channel.note}</p> : null}
    </article>
  );
}
