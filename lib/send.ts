import type { Answer } from "@/lib/answer";
import { WAIT } from "@/lib/limits";
import { WORDS } from "@/lib/words";

const isAnswer = (body: unknown): body is Answer<never> => typeof body === "object" && body !== null && "ok" in body && typeof body.ok === "boolean";

/** From the page to its own server. Always answers: no connection is an answer too, and never a "no". */
export async function send<T>(to: string, body: unknown): Promise<Answer<T>> {
  try {
    const res = await fetch(to, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(WAIT.save),
    });
    const answer: unknown = await res.json();
    if (isAnswer(answer)) return answer;
    console.error(`${to} answered ${res.status} with something else`);
  } catch (err) {
    console.error(`${to} didn't answer`, err);
  }
  return { ok: false, answered: false, refusal: navigator.onLine ? WORDS.noAnswer : WORDS.offline };
}
