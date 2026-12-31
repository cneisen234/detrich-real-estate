import { choice, email, longText, optional, phone, text, type Checks } from "@/lib/checks";
import { KINDS, type Kind } from "@/lib/listing";

const person = {
  name: text("your name"),
  phone: phone("your phone number"),
  email: optional(email("your email address")),
} satisfies Checks;

const message = { ...person, message: longText("your message") };

export const contact = { name: "contact", checks: message };

export const showing = { name: "showing", checks: message };

export const selling = {
  name: "selling",
  checks: {
    ...person,
    address: optional(text("the property's address")),
    kind: choice("what it is", Object.fromEntries(KINDS.map((k) => [k.key, k.one])) as Record<Kind, string>),
    message: optional(longText("anything we should know")),
  },
};
