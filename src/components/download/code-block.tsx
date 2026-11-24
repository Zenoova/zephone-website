"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

/**
 * The commands to run, in a terminal-looking box with its copy button on the right, as on bun.com. The `$` is only drawn, it is not copied;
 * `label` is drawn as a comment above the commands.
 */
export function CodeBlock({ lines, label, className }: { lines: string[]; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // the clipboard may be blocked (insecure context, permissions): the text stays selectable
    }
  }

  return (
    <div className={cn("flex w-full items-stretch overflow-hidden rounded-xl border border-line-strong bg-black/40 text-left", className)}>
      <pre className="min-w-0 flex-1 overflow-x-auto px-4 py-3.5 font-mono text-[0.85rem] leading-relaxed" tabIndex={0}>
        <code>
          {label ? <span className="block text-muted-foreground/70 select-none"># {label}</span> : null}
          {lines.map((line) => (
            <span key={line} className="block whitespace-pre">
              <span className="mr-3 text-foreground/45 select-none">$</span>
              {line}
            </span>
          ))}
        </code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="grid w-12 shrink-0 place-items-center border-l border-line-strong text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none focus-visible:ring-inset"
        aria-label={copied ? "Copied" : lines.length > 1 ? "Copy the commands" : "Copy the command"}
      >
        {copied ? <Check className="size-4 text-emerald-400" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
