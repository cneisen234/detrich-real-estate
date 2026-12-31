import "server-only";
import { business } from "@/lib/detrich-real-estate";
import { WAIT } from "@/lib/limits";

const VERIFY = "https://www.google.com/recaptcha/api/siteverify";
const LOWEST_SCORE = 0.5;
const WRONG_KEY = ["missing-input-secret", "invalid-input-secret"];

type Found = { success: boolean; score?: number; action?: string; "error-codes"?: string[] };

/** True only when Google says so. A key that's missing or wrong, or no answer, is reported and lets people through. */
export async function isRobot(token: string, action: string): Promise<boolean> {
  if (business.isDemo) return false;
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === "production") console.error("RECAPTCHA_SECRET_KEY is missing: robots aren't kept out");
    return false;
  }
  try {
    const res = await fetch(VERIFY, { method: "POST", body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(WAIT.google) });
    const found = (await res.json()) as Found;
    if (found.success) return found.action !== action || (found.score ?? 0) < LOWEST_SCORE;
    if (!found["error-codes"]?.some((code) => WRONG_KEY.includes(code))) return true;
    console.error("RECAPTCHA_SECRET_KEY is wrong: robots aren't kept out");
  } catch (err) {
    console.error("Google's robot check didn't answer", err);
  }
  return false;
}
