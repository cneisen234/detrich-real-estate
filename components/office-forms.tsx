"use client";

import type { ReactNode } from "react";
import type { Check, Words } from "@/lib/checks";
import { contact, selling, showing } from "@/lib/forms";
import { CALL } from "@/lib/links";
import { ChoiceBox, TextBox } from "./boxes";
import { ButtonLink } from "./button";
import { Form, FormFoot, useForm, type BoxOf } from "./form";
import { Message } from "./message";

const Thanks = () => (
  <Message title="Thank you">
    <p className="mb-5">To talk to someone now, call the office.</p>
    <ButtonLink small href={CALL}>
      Call the office
    </ButtonLink>
  </Message>
);

/** Who's writing, asked the same way on every form. */
function PersonBoxes({ box }: { box: (part: "name" | "phone" | "email") => BoxOf<Check<unknown, Words>> }) {
  return (
    <>
      <TextBox box={box("name")} label="Name" fills="name" />
      <Pair>
        <TextBox box={box("phone")} label="Phone" />
        <TextBox box={box("email")} label="Email" />
      </Pair>
    </>
  );
}

const Pair = ({ children }: { children: ReactNode }) => <div className="grid gap-x-4 sm:grid-cols-2">{children}</div>;

/** `message`: what it says before anyone types. */
function MessageForm({ rules, message = "", children }: { rules: typeof contact; message?: string; children: string }) {
  const form = useForm(rules, { message });
  if (form.done) return <Thanks />;
  return (
    <Form form={form}>
      <PersonBoxes box={form.box} />
      <TextBox box={form.box("message")} label="Message" />
      <FormFoot form={form} sending="Sending…">
        {children}
      </FormFoot>
    </Form>
  );
}

export const ContactForm = () => <MessageForm rules={contact}>Send</MessageForm>;

export const ShowingForm = ({ address }: { address: string }) => (
  <MessageForm rules={showing} message={`I'd like to see ${address}.`}>
    Request a showing
  </MessageForm>
);

export function SellingForm() {
  const form = useForm(selling);
  if (form.done) return <Thanks />;
  return (
    <Form form={form}>
      <PersonBoxes box={form.box} />
      <Pair>
        <TextBox box={form.box("address")} label="Property address" fills="street-address" />
        <ChoiceBox box={form.box("kind")} label="What is it?" />
      </Pair>
      <TextBox box={form.box("message")} label="Anything we should know?" />
      <FormFoot form={form} sending="Sending…">
        Send
      </FormFoot>
    </Form>
  );
}
