"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

/** The commands to run, in a terminal-looking block with a copy button. The `$` is only drawn, it is not copied. */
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
    <div className={cn("overflow-hidden rounded-xl border border-line-strong bg-black/40", className)}>
      <div className="flex items-center justify-between border-b border-line px-3.5 py-2">
        <span className="font-mono text-xs text-muted-foreground">{label ?? "Terminal"}</span>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
          aria-label={copied ? "Copied" : "Copy the commands"}
        >
          {copied ? <Check className="size-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-[0.8rem] leading-relaxed">
        <code>
          {lines.map((line) => (
            <span key={line} className="block whitespace-pre">
              <span className="mr-2.5 text-muted-foreground/60 select-none">$</span>
              {line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
