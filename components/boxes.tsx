"use client";

import type { ComponentProps, ReactNode } from "react";
import type { Check, Choice, Words } from "@/lib/checks";
import type { BoxOf } from "./form";

type Any = BoxOf<Check>;

const problemId = (box: Any) => `${box.id}-problem`;

/** What screen readers need to know about a box. */
const said = (box: Any) => ({
  "aria-required": box.check.required || undefined,
  "aria-invalid": box.problem ? true : undefined,
  "aria-describedby": box.problem ? problemId(box) : undefined,
});

function Field({ box, label, children }: { box: Any; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={box.id}>{box.check.required ? label : `${label} (optional)`}</label>
      {children}
      <p id={problemId(box)} data-problem>
        {box.problem}
      </p>
    </div>
  );
}

/** What a phone's keyboard and the browser's own filling-in need, by what the box holds. */
const TYPES: Record<Words["kind"], Pick<ComponentProps<"input">, "type" | "autoComplete" | "spellCheck" | "autoCapitalize">> = {
  text: { type: "text" },
  long: {},
  email: { type: "email", autoComplete: "email", spellCheck: false, autoCapitalize: "none" },
  phone: { type: "tel", autoComplete: "tel" },
};

/** Words of any kind: the check decides which. `fills`: what the browser may fill in, like "name". */
export function TextBox({ box, label, fills }: { box: BoxOf<Check<unknown, Words>>; label: string; fills?: string }) {
  const shared = { id: box.id, name: box.name, value: box.typed, ...said(box) };
  return (
    <Field box={box} label={label}>
      {box.check.kind === "long" ? (
        <textarea {...shared} onChange={(e) => box.onType(e.target.value)} />
      ) : (
        <input {...TYPES[box.check.kind]} {...(fills && { autoComplete: fills })} {...shared} onChange={(e) => box.onType(e.target.value)} />
      )}
    </Field>
  );
}

/** One of many. */
export function ChoiceBox({ box, label }: { box: BoxOf<Check<unknown, Choice>>; label: string }) {
  return (
    <Field box={box} label={label}>
      <select id={box.id} name={box.name} value={box.typed} {...said(box)} onChange={(e) => box.onType(e.target.value)}>
        <option value="">Choose one</option>
        {Object.entries(box.check.choices).map(([value, words]) => (
          <option key={value} value={value}>
            {words}
          </option>
        ))}
      </select>
    </Field>
  );
}
