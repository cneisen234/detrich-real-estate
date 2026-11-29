import { detrich } from "@/lib/detrich";

// What a form shows once it's sent. DEMO: the site has no email service yet,
// so it says plainly that nothing went anywhere.
export default function FormThanks({ name }: { name: string }) {
  return (
    // No border of its own: it replaces the form inside the form's box.
    <div role="status">
      <p className="display text-[28px]">Thanks{name ? `, ${name}` : ""}.</p>
      <p className="mt-2 text-ink-2">
        This is a demo site, so your message wasn&apos;t sent anywhere. On the live site it goes straight to the office.
      </p>
      <a href={detrich.phoneHref} className="btn btn-ink btn-sm mt-5">
        Call the office
      </a>
    </div>
  );
}

// First name from a form's "name" field, for the thank-you.
export function firstName(form: HTMLFormElement) {
  return String(new FormData(form).get("name") ?? "").trim().split(" ")[0] ?? "";
}
