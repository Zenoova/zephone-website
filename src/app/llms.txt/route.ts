import { address, pages, platformPageInfo } from "@/lib/pages";
import { platforms } from "@/lib/device";
import { site } from "@/lib/site";

// A summary of the site for the language models that read it (https://llmstxt.org), in Markdown: what ZePhone is, and where to read more.

const link = (title: string, path: string, note: string) => `- [${title}](${address(path)}): ${note}`;

// Written once, when the site is built.
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "ZePhone is a free SIP softphone with a real SIP stack (the open-source Baresip engine) for macOS, Windows, Linux, iPhone, iPad, Android and Huawei. It connects to any standard SIP server (Asterisk, FreeSWITCH, 3CX, a carrier or a hosted PBX); it does not provide SIP accounts or phone numbers. Calls, recordings, contacts and history stay on the device.",
    "",
    "## Pages",
    "",
    link("Home", "/", site.tagline),
    link(pages.download.title, pages.download.path, pages.download.description),
    ...platforms.map((platform) => {
      const info = platformPageInfo(platform);
      return link(info.title, info.path, info.description);
    }),
    link(pages.changelog.title, pages.changelog.path, pages.changelog.description),
    link(pages.support.title, pages.support.path, pages.support.description),
    "",
    "## Legal",
    "",
    link(pages.privacy.title, pages.privacy.path, pages.privacy.description),
    link(pages.terms.title, pages.terms.path, pages.terms.description),
    link(pages.legal.title, pages.legal.path, pages.legal.description),
    link(pages.licenses.title, pages.licenses.path, pages.licenses.description),
    "",
    "## Source",
    "",
    `- [GitHub](${site.repoUrl}): the source code and the releases of the application.`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
