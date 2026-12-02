import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { NotebookPage } from "../components/notebook/NotebookPage";

const DESCRIPTION =
  "How Cadence, Prem Patel's personal Google app, uses, stores and shares Google data, and how to remove its access.";
const USER_DATA_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";
const PERMISSIONS = "https://myaccount.google.com/permissions";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Cadence — Prem Patel" },
      { name: "description", content: DESCRIPTION },
      { property: "og:url", content: "https://premp.in/privacy" },
      { property: "og:title", content: "Privacy — Cadence — Prem Patel" },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:title", content: "Privacy — Cadence — Prem Patel" },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://premp.in/privacy" }],
  }),
  component: Privacy,
});

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      rel="noreferrer noopener"
      className="text-[var(--link)] underline decoration-[var(--link)]/50 underline-offset-2 hover:text-[var(--ink)]"
    >
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="ink-hand text-2xl text-[var(--ink)]">{title}</h2>
      <div className="mt-1 space-y-2 text-sm text-[var(--ink)]">{children}</div>
    </section>
  );
}

function Privacy() {
  return (
    <NotebookPage currentPath="/privacy" title="Privacy" kicker="Cadence" align="start">
      <p className="text-[var(--ink-muted)]">
        What Cadence, my personal Google app, does with your Google data.
      </p>
      <div className="mt-6 max-w-prose space-y-6">
        <Section title="Who runs it">
          <p>
            Cadence is a personal, self-hosted automation that I, Prem Patel, run. It connects
            Google accounts to Open Connector, my private agent gateway, on a private server I run.
          </p>
        </Section>
        <Section title="Who uses it">
          <p>
            I use it, along with a few people I know personally. Each of them authorised Cadence on
            their own Google account. It is not offered to the public.
          </p>
        </Section>
        <Section title="What it can access">
          <p>Only what each person grants when they authorise it. That can include:</p>
          <ul className="list-disc space-y-0.5 pl-5 marker:text-[var(--red-pencil)]">
            <li>Gmail, to read, organise, draft and send email</li>
            <li>Google Drive</li>
            <li>Google Calendar</li>
            <li>Google Sheets</li>
            <li>Google Search Console</li>
          </ul>
          <p>Google Docs, Slides, Tasks and Contacts may be added later.</p>
        </Section>
        <Section title="How it uses data">
          <p>
            Cadence uses your data only to do tasks you ask for. For example, it can summarise or
            sort your email, or read and update your files.
          </p>
        </Section>
        <Section title="AI processing">
          <p>
            Cadence's agents run on AI models. To do a task you asked for, Cadence may send the
            content that task needs, such as an email you want summarised, to the AI model provider
            the agent runs on.
          </p>
        </Section>
        <Section title="Storage and security">
          <p>
            The access tokens Google issues for your account are what let Cadence act on it. They
            are stored encrypted on my private server.
          </p>
        </Section>
        <Section title="Sharing">
          <p>
            I don't sell your data, and I don't use it for advertising. I don't share it with anyone
            else, unless a task you asked for needs that. For example, an email you ask Cadence to
            send goes to its recipients.
          </p>
        </Section>
        <Section title="Google's Limited Use">
          <p>
            Cadence's use and transfer to any other app of information received from Google APIs
            will adhere to the{" "}
            <Out href={USER_DATA_POLICY}>Google API Services User Data Policy</Out>, including the
            Limited Use requirements.
          </p>
        </Section>
        <Section title="Removing access">
          <p>
            You can remove Cadence's access at any time at{" "}
            <Out href={PERMISSIONS}>myaccount.google.com/permissions</Out>. To ask about your data,
            or anything else about Cadence, email me at{" "}
            <Out href="mailto:hello@premp.in">hello@premp.in</Out>.
          </p>
        </Section>
      </div>
      <p className="mt-8 text-xs text-[var(--ink-faint)]">Last updated 2 December 2026.</p>
    </NotebookPage>
  );
}
