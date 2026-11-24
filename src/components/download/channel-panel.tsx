import { ArrowUpRight } from "lucide-react";

import Badge from "@/components/arc/badge/badge";
import Button from "@/components/arc/button/button";
import { CodeBlock } from "@/components/download/code-block";
import { LinkButton } from "@/components/site/link-button";
import type { Channel, Group } from "@/lib/channels";

/**
 * One way to get ZePhone, centred under its tab: what it is, whether it is open yet, and what to run or press. Before it is open, it
 * still shows what it will offer, dimmed, so the visitor knows what to expect. `group` is the distribution it is meant for (Linux).
 */
export function ChannelPanel({ channel, group }: { channel: Channel; group?: Group | null }) {
  const soon = channel.state === "soon";
  const links = channel.actions.filter((action) => action.type === "link");
  const commands = channel.actions.filter((action) => action.type === "command");
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-5 text-center">
      <div className="flex flex-col items-center gap-2">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <h2 className="text-xl font-medium tracking-tight">{channel.name}</h2>
          {soon ? (
            <Badge size="sm" tone="warning" dot>
              Coming soon
            </Badge>
          ) : null}
        </div>
        <p className="max-w-lg text-sm text-pretty text-muted-foreground">{channel.summary}</p>
        {group ? (
          <p className="max-w-lg text-xs text-pretty text-muted-foreground/80">
            {group.label}
            {group.description ? <span className="block">{group.description}</span> : null}
          </p>
        ) : null}
      </div>

      {soon ? (
        <p className="w-full rounded-lg border border-dashed border-line-strong px-3.5 py-2.5 text-sm text-muted-foreground">
          {channel.kind === "store" ? "The listing is ready and waits for its first version." : "It becomes available with the first release. Here is how it will work."}
        </p>
      ) : null}

      <div className={soon ? "flex w-full flex-col items-center gap-4 opacity-55" : "flex w-full flex-col items-center gap-4"}>
        {links.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-2.5">
            {links.map((action) =>
              soon ? (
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
        ) : null}
        {commands.map((action, index) => (action.type === "command" ? <CodeBlock key={index} lines={action.lines} label={action.label} /> : null))}
      </div>

      {channel.note ? <p className="max-w-lg text-xs leading-relaxed text-pretty text-muted-foreground">{channel.note}</p> : null}
    </div>
  );
}
