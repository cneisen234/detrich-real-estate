import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

// Shown for any address that doesn't exist, including a listing that's gone.
export default function NotFound() {
  return (
    <section className="wrap py-20 md:py-28">
      <p className="label">Page not found</p>
      <h1 className="display mt-2 text-[44px] md:text-[64px]">
        That page <span className="text-red">isn&apos;t here.</span>
      </h1>
      <p className="mt-4 max-w-[32rem] text-[19px] text-ink-2">
        It may have moved, or the listing may no longer be for sale. Try the listings, or head home.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/listings" className="btn btn-ink">
          See the listings
        </Link>
        <Link href="/" className="btn btn-outline">
          Home
        </Link>
      </div>
    </section>
  );
}
