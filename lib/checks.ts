// What each box may hold. The box and the server check with these same rules, so they never disagree.

import type { Problems } from "@/lib/answer";
import { count } from "@/lib/format";
import { LETTERS } from "@/lib/limits";
import { EMAIL, phoneDigits, phoneText } from "@/lib/patterns";

type Read<T> = { value: T } | { problem: string };

export type Words = { kind: keyof typeof LETTERS };
export type Choice = { kind: "choice"; choices: Record<string, string> };
type Rule = Words | Choice;

export type Check<T = unknown, R extends Rule = Rule> = R & { required: boolean; read: (typed: string) => Read<T> };
export type Checks = Record<string, Check>;
export type Values<C extends Checks> = { [K in keyof C]: C[K] extends { read: (typed: string) => Read<infer T> } ? T : never };
export type Typed = Record<string, string>;

/** A form, once: the page draws it with `useForm`, and app/api/<its name> saves it through the door, by the same checks. */
export type FormRules<C extends Checks> = { name: string; checks: C };

/** `ask` finishes the sentence "Please add …", or "Please choose …". */
function must<T, R extends Rule>(rule: R, ask: string, read: (typed: string, missing: string) => Read<T>): Check<T, R> {
  const missing = `Please ${rule.kind === "choice" ? "choose" : "add"} ${ask}.`;
  return { ...rule, required: true, read: (typed) => (typed.trim() ? read(typed, missing) : { problem: missing }) };
}

/** May be left empty. Its value is null then. */
export function optional<T, R extends Rule>(check: R & { required: boolean; read: (typed: string) => Read<T> }): Check<T | null, R> {
  return { ...check, required: false, read: (typed) => (typed.trim() ? check.read(typed) : { value: null }) };
}

function words<K extends Words["kind"]>(kind: K, ask: string, read: (text: string) => Read<string>) {
  return must({ kind }, ask, (typed) => {
    const text = typed.trim();
    const over = text.length - LETTERS[kind];
    return over > 0 ? { problem: `That's ${count(over, "letter")} too long.` } : read(text);
  });
}

export const text = (ask: string) => words("text", ask, (value) => ({ value }));
export const longText = (ask: string) => words("long", ask, (value) => ({ value }));

export const email = (ask: string) => words("email", ask, (value) => (EMAIL.test(value) ? { value } : { problem: "That email address isn't complete." }));

export const phone = (ask: string) =>
  words("phone", ask, (typed) => {
    const digits = phoneDigits(typed);
    return digits ? { value: phoneText(digits) } : { problem: "Please add all ten digits, area code first." };
  });

/** `choices`: what's saved, and what people read. */
export function choice<V extends string>(ask: string, choices: Record<V, string>): Check<V, Choice> {
  return must({ kind: "choice", choices }, ask, (typed, missing): Read<V> => (Object.hasOwn(choices, typed) ? { value: typed as V } : { problem: missing }));
}

/** Every wrong box at once, or every value. */
export function readAll<C extends Checks>(checks: C, typed: Typed): { values: Values<C> } | { problems: Problems } {
  const values: Record<string, unknown> = {};
  const problems: Problems = {};
  for (const [name, check] of Object.entries(checks)) {
    const found = check.read(typed[name] ?? "");
    if ("problem" in found) problems[name] = found.problem;
    else values[name] = found.value;
  }
  return Object.keys(problems).length ? { problems } : { values: values as Values<C> };
}
