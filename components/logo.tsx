import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/detrich-real-estate";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="shrink-0" onClick={onClick}>
      <Image src="/brand/detrich-logo.png" alt={`${business.name}, home`} width={176} height={194} loading="eager" className="logo" />
    </Link>
  );
}
