"use client";

import { useRef, useState, type ReactNode, type SubmitEvent } from "react";
import type { Problems } from "@/lib/answer";
import { readAll, type Check, type Checks, type FormRules, type Typed } from "@/lib/checks";
import { newPress } from "@/lib/press";
import { robotToken } from "@/lib/robot-check";
import { send } from "@/lib/send";
import { WORDS } from "@/lib/words";
import { Button } from "./button";
import { useKept } from "./use-kept";

/** Kept beside what's typed, under a name no box can have. */
const PRESS = "(press)";

/** Everything a box needs from its form. */
export type BoxOf<C extends Check = Check> = { id: string; name: string; check: C; typed: string; problem?: string; onType: (typed: string) => void };

type Refused = { words: string; outOfDate?: boolean };

/** `start`: what the boxes hold before anyone types. */
export function useForm<C extends Checks>({ name, checks }: FormRules<C>, start?: Typed) {
  const { kept, keep, forget } = useKept(name);
  const [problems, setProblems] = useState<Problems>({});
  const [refused, setRefused] = useState<Refused | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  // Two presses can come before the page is drawn again.
  const busy = useRef(false);

  const typed: Typed = { ...start, ...kept };
  const idOf = (box: string) => `${name}-${box}`;

  function showWrong(found: Problems, words: string) {
    setProblems(found);
    setRefused({ words });
    const first = Object.keys(checks).find((n) => n in found);
    if (!first) return;
    requestAnimationFrame(() => {
      const box = document.getElementById(idOf(first));
      box?.focus({ preventScroll: true });
      box?.scrollIntoView({ block: "center" });
    });
  }

  /** Null when something's wrong, and it's been said. */
  function whatToSend(): Typed | null {
    const read = readAll(checks, typed);
    if ("problems" in read) {
      showWrong(read.problems, WORDS.someWrong);
      return null;
    }
    return Object.fromEntries(Object.keys(checks).map((n) => [n, typed[n] ?? ""]));
  }

  async function sendIt() {
    const sent = whatToSend();
    if (!sent) return;
    const mark: Typed = { [PRESS]: kept[PRESS] ?? newPress() };
    keep(mark);
    const answer = await send(`/api/${name}`, { typed: sent, press: mark[PRESS], robot: await robotToken(name) });
    if (answer.ok) {
      forget({ ...sent, ...mark });
      setDone(true);
      return;
    }
    if (answer.problems) showWrong(answer.problems, answer.refusal);
    else setRefused({ words: answer.refusal, outOfDate: answer.outOfDate });
    // After a clear no, pressing again is a new save. Until then it's the same one.
    if (answer.answered !== false) forget(mark);
  }

  async function submit() {
    if (busy.current) return;
    busy.current = true;
    setSending(true);
    setProblems({});
    setRefused(null);
    try {
      await sendIt();
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return {
    sending,
    refused,
    /** Set once it's saved. */
    done,
    submit,
    again() {
      setDone(false);
      const first = Object.keys(checks)[0];
      requestAnimationFrame(() => document.getElementById(idOf(first))?.focus());
    },
    box<N extends keyof C & string>(box: N): BoxOf<C[N]> {
      return {
        id: idOf(box),
        name: box,
        check: checks[box],
        typed: typed[box] ?? "",
        problem: problems[box],
        onType(next) {
          keep({ [box]: next });
          // An explanation stays until it's put right.
          if (!problems[box] || "problem" in checks[box].read(next)) return;
          const left = Object.fromEntries(Object.entries(problems).filter(([n]) => n !== box));
          setProblems(left);
          if (!Object.keys(left).length) setRefused(null);
        },
      };
    },
  };
}

type FormState = Pick<ReturnType<typeof useForm>, "sending" | "refused" | "submit">;

export function Form({ form, children }: { form: FormState; children: ReactNode }) {
  const onSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    void form.submit();
  };
  return (
    <form noValidate onSubmit={onSubmit}>
      {children}
    </form>
  );
}

/** The button, and under it what went wrong, so the button never moves. */
export function FormFoot({ form, children, sending }: { form: FormState; children: ReactNode; sending: string }) {
  return (
    <div>
      <Button type="submit" off={form.sending}>
        {form.sending ? sending : children}
      </Button>
      <p role="alert" data-problem>
        {form.refused?.words}
      </p>
      {form.refused?.outOfDate && <Button onClick={() => location.reload()}>Open it again</Button>}
    </div>
  );
}
