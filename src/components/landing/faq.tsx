import Accordion from "@/components/arc/accordion/accordion";
import { Section, SectionHeading } from "@/components/site/section";
import Link from "next/link";

export const faqItems = [
  { title: "Do I need an account with ZePhone?", content: "No. ZePhone is a softphone: you enter the server, the username and the password that your employer, PBX administrator or SIP provider gave you. We do not provide SIP accounts, phone numbers or calling credit, and there is nothing to sign up for with us." },
  { title: "Which servers does it work with?", content: "Any standard SIP server: Asterisk, FreeSWITCH, 3CX, a carrier or a hosted PBX. You choose the port and the transport (UDP, TCP or TLS), and you can connect several accounts at the same time." },
  { title: "Does it ring when the app is closed?", content: "ZePhone receives calls while it is running. On computers it can stay in the menu bar or the system tray when the window is closed, and start at login. On Android a small notification keeps it alive. On iPhone and iPad, incoming calls ring only while the app is open for now." },
  { title: "Where are my recordings?", content: "On your device only. Automatic recording of answered calls can be turned off in the settings. Depending on your country, recording a call may need the other person's consent: telling them is your responsibility." },
  { title: "What does it send to you?", content: "Calls, recordings, contacts and history never leave your device or your server. Two optional features, on by default and easy to turn off, send crash reports and four anonymous usage events, scrubbed of numbers, names and call content." },
  { title: "Is it free? Is it open source?", content: "ZePhone is free. Its engine, Baresip, is open source, and the source code of the application is on GitHub." },
];

export function Faq() {
  return (
    <Section id="faq">
      <div className="grid md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-6 px-6 py-16 sm:px-12 md:py-24">
          <SectionHeading label="Questions" title={<>Short <em className="text-muted-foreground">answers.</em></>} align="left">
            Something else? The support page has the setup steps and the usual fixes.
          </SectionHeading>
          <Link href="/support" className="w-fit text-sm text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-foreground">
            Open the support page
          </Link>
        </div>
        <div className="border-t border-line px-3 py-8 sm:px-8 md:border-t-0 md:border-l md:py-16">
          <Accordion items={faqItems} defaultOpen={0} />
        </div>
      </div>
    </Section>
  );
}
