import type { ComponentProps } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { cn } from "@/lib/utils";

const link = ({ href = "", children, ...props }: ComponentProps<"a">) => {
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...props} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-foreground underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-foreground">
      {children}
    </a>
  );
};

const components: Components = {
  h1: (props) => <h1 className="mb-6 font-serif text-4xl tracking-tight sm:text-5xl" {...props} />,
  h2: (props) => <h2 className="mt-12 mb-4 text-2xl font-medium tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-3 text-lg font-medium tracking-tight" {...props} />,
  p: (props) => <p className="my-4 leading-relaxed text-foreground/80" {...props} />,
  ul: (props) => <ul className="my-4 list-disc space-y-2 pl-6 leading-relaxed text-foreground/80 marker:text-muted-foreground" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-2 pl-6 leading-relaxed text-foreground/80 marker:text-muted-foreground" {...props} />,
  li: (props) => <li className="pl-1" {...props} />,
  a: link,
  strong: (props) => <strong className="font-medium text-foreground" {...props} />,
  em: (props) => <em className="text-foreground/90" {...props} />,
  hr: () => <hr className="my-10 border-line" />,
  blockquote: (props) => <blockquote className="my-6 border-l-2 border-line-strong pl-4 text-muted-foreground" {...props} />,
  code: (props) => <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]" {...props} />,
  pre: (props) => <pre className="my-5 overflow-x-auto rounded-xl border border-line-strong bg-black/40 p-4 font-mono text-sm [&_code]:bg-transparent [&_code]:p-0" {...props} />,
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-line bg-surface px-4 py-2.5 font-medium" {...props} />,
  td: (props) => <td className="border-b border-line px-4 py-2.5 align-top text-foreground/80 last:border-b-0" {...props} />,
};

/** Markdown with the type of the site: serif titles, quiet body text, hairline tables. Used for the legal pages, the support page and the changelog. */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("text-base", className)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
