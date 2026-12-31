import Script from "next/script";
import { ROBOT_KEY } from "@/lib/robot-check";

/** What runs on every page and has no place of its own on it. */
export function SiteWide() {
  return (
    <>
      {ROBOT_KEY && <Script src={`https://www.google.com/recaptcha/api.js?render=${ROBOT_KEY}`} />}
    </>
  );
}
