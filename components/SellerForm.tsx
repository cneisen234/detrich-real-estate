"use client";

import { useState } from "react";
import FormThanks, { firstName } from "@/components/FormThanks";
import { KINDS } from "@/lib/listing-utils";

// Tell the office about a property to sell. DEMO, like the showing form:
// nothing is sent, and the form says so. On the live site this posts to the office.
export default function SellerForm() {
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
      <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <label className="block">
          <span className="text-[15px] font-bold">Property address</span>
          <input name="address" autoComplete="street-address" className="field mt-1.5" />
        </label>
        <label className="block">
          <span className="text-[15px] font-bold">What is it?</span>
          <select name="kind" className="select mt-1.5 min-h-[49px] w-full border-rule font-normal focus:border-ink" defaultValue="home">
            {KINDS.map((k) => (
              <option key={k.key} value={k.key}>
                {k.one}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="text-[15px] font-bold">Anything we should know?</span>
        <textarea name="message" className="field mt-1.5" />
      </label>
      <button type="submit" className="btn btn-ink w-full sm:w-auto">
        Send
      </button>
      <p className="text-[13px] text-ink-2">Demo site: messages aren&apos;t sent anywhere yet.</p>
    </form>
  );
}
