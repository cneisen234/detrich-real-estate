"use client";

import { useState } from "react";
import FormThanks, { firstName } from "@/components/FormThanks";

// Name, phone, email and a message. Used for showing requests and the contact
// page. DEMO: the site has no email service yet, so nothing is sent; the form
// says so plainly, before and after. On the live site this posts to the office
// (SendGrid, with the visitor as Reply-To).
export default function MessageForm({ message = "", submitLabel }: { message?: string; submitLabel: string }) {
  const [sentTo, setSentTo] = useState<string | null>(null);

  if (sentTo !== null) return <FormThanks name={sentTo} />;

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSentTo(firstName(e.currentTarget));
      }}
    >
      <label className="block">
        <span className="text-[15px] font-bold">Name</span>
        <input name="name" required autoComplete="name" className="field mt-1.5" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[15px] font-bold">Phone</span>
          <input name="phone" type="tel" required autoComplete="tel" className="field mt-1.5" />
        </label>
        <label className="block">
          <span className="text-[15px] font-bold">Email</span>
          <input name="email" type="email" autoComplete="email" className="field mt-1.5" />
        </label>
      </div>
      <label className="block">
        <span className="text-[15px] font-bold">Message</span>
        <textarea name="message" required={!message} className="field mt-1.5" defaultValue={message} />
      </label>
      <button type="submit" className="btn btn-ink w-full sm:w-auto">
        {submitLabel}
      </button>
      <p className="text-[13px] text-ink-2">Demo site: messages aren&apos;t sent anywhere yet.</p>
    </form>
  );
}
