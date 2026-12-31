// The emails the site sends, through SendGrid.

import "server-only";
import { business } from "@/lib/detrich-real-estate";
import { WAIT } from "@/lib/limits";
import { siteEmailHeaders, type SiteEmailKind } from "@/lib/pilot-light/email";

const SENDGRID = "https://api.sendgrid.com/v3/mail/send";
/** Addresses made for examples. Nobody reads them, and mail that bounces costs the business its good name. */
const NOBODY = /[@.]example\.(com|net|org)$/i;

/** A piece of an email, for programs that show HTML and for those that only show text. */
type Part = { html: string; text: string };

/** What people type goes in as words, never as HTML. */
const safe = (words: string) => words.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const title = (words: string): Part => ({ html: `<h1>${safe(words)}</h1>`, text: words });

export const say = (words: string): Part => ({ html: words.split("\n").map((line) => `<p>${safe(line)}</p>`).join(""), text: words });

/** Like "Phone" and their number, a line each. What's empty is left out. */
export function rows(all: [label: string, value: string | null][]): Part {
  const given = all.filter((row): row is [string, string] => Boolean(row[1]));
  return {
    html: `<table>${given.map(([label, value]) => `<tr><td>${safe(label)}</td><td>${safe(value)}</td></tr>`).join("")}</table>`,
    text: given.map(([label, value]) => `${label}: ${value}`).join("\n"),
  };
}

type Email = {
  /** What it is, so Pilot Light never takes it for a customer writing in. */
  kind: SiteEmailKind;
  to: string;
  subject: string;
  parts: Part[];
  /** Who an answer goes to. */
  replyTo?: { email: string; name: string };
};

/** Where the business reads what the site tells it. */
export const OWN_INBOX = process.env.EMAIL_ALERTS_TO || business.email;

/** Whether it went out. Trouble is reported and never thrown: what an email tells of has already happened. */
export async function sendEmail({ kind, to, subject, parts, replyTo }: Email): Promise<boolean> {
  if (business.isDemo) return true;
  if (NOBODY.test(to)) {
    console.error(`"${subject}" wasn't sent: ${to} is a made-up address`);
    // A made-up customer is only a test. A made-up inbox means nobody reads what people send.
    return to !== OWN_INBOX;
  }
  const { SENDGRID_API_KEY: key, EMAIL_FROM: from } = process.env;
  if (!key || !from) {
    console.error(`"${subject}" wasn't sent: SENDGRID_API_KEY or EMAIL_FROM is missing`);
    return false;
  }
  const html = `<!doctype html><html lang="en"><body>${parts.map((p) => p.html).join("")}</body></html>`;
  try {
    const res = await fetch(SENDGRID, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: from, name: business.name },
        reply_to: replyTo,
        subject,
        headers: siteEmailHeaders(kind),
        content: [
          { type: "text/plain", value: parts.map((p) => p.text).join("\n\n") },
          { type: "text/html", value: html },
        ],
      }),
      signal: AbortSignal.timeout(WAIT.email),
    });
    if (!res.ok) console.error(`"${subject}" wasn't sent: SendGrid answered ${res.status}`);
    return res.ok;
  } catch (err) {
    console.error(`"${subject}" wasn't sent`, err);
    return false;
  }
}
