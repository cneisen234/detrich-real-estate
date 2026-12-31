// Google's robot check, the browser's half. The server's half is lib/recaptcha.ts.

import { business } from "@/lib/detrich-real-estate";
import { WAIT } from "@/lib/limits";

declare global {
  interface Window {
    grecaptcha?: { ready: (run: () => void) => void; execute: (key: string, options: { action: string }) => Promise<string> };
  }
}

/** None on a demo, whose forms send nothing. */
export const ROBOT_KEY = business.isDemo ? undefined : process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

/** Empty when Google can't be reached: the server decides what that means. */
export async function robotToken(action: string): Promise<string> {
  const google = window.grecaptcha;
  const key = ROBOT_KEY;
  if (!key || !google) return "";
  try {
    return await Promise.race([
      new Promise<string>((done) => google.ready(() => done(google.execute(key, { action })))),
      new Promise<string>((done) => setTimeout(() => done(""), WAIT.google)),
    ]);
  } catch (err) {
    console.error("Google's robot check failed", err);
    return "";
  }
}
