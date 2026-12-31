import "server-only";
import { Refusal } from "@/lib/answer";
import { OWN_INBOX, rows, say, sendEmail, title } from "@/lib/email";
import { WORDS } from "@/lib/words";

type Told = { name: string; phone: string; email: string | null; message: string | null };

/** What someone wrote on the site, to the office's inbox. Answering it writes back to them. */
export async function tellOffice(words: string, { name, phone, email, message }: Told, more: [label: string, value: string | null][] = []) {
  const sent = await sendEmail({
    kind: "contact_form",
    to: OWN_INBOX,
    subject: words,
    // Pilot Light shows what stands between "Message:" and the line of one dash.
    parts: [title(words), rows([["Phone", phone], ["Email", email], ...more]), ...(message ? [say("Message:"), say(message), say("—")] : [])],
    replyTo: email ? { email, name } : undefined,
  });
  if (!sent) throw new Refusal(WORDS.trouble);
}
