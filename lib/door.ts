import "server-only";
import { Refusal, type Answer } from "@/lib/answer";
import { readAll, type Checks, type FormRules, type Typed, type Values } from "@/lib/checks";
import { SAVE_LETTERS } from "@/lib/limits";
import { isPress } from "@/lib/press";
import { isRobot } from "@/lib/recaptcha";
import { WORDS } from "@/lib/words";

/** Who a save may be for, and how we know it's them. Someone who isn't gets a Refusal. */
const PEOPLE = {
  anyone: async () => ({}),
};

type Who = keyof typeof PEOPLE;
type Person<W extends Who> = Awaited<ReturnType<(typeof PEOPLE)[W]>>;
type Asked<W extends Who, C extends Checks> = { person: Person<W>; values: Values<C>; press: string };

const STATUS = { done: 200, refused: 422, trouble: 500 };

const answer = <T>(body: Answer<T>, status: number) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const outOfDate = () => new Refusal(WORDS.outOfDate, { outOfDate: true });

const isTyped = (values: unknown): values is Typed => typeof values === "object" && values !== null && !Array.isArray(values) && Object.values(values).every((v) => typeof v === "string");

/** A page elsewhere can't press our buttons for somebody. */
function ownPage(request: Request): boolean {
  const from = request.headers.get("origin");
  return from !== null && URL.canParse(from) && new URL(from).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
}

async function asked(request: Request, checks: Checks): Promise<{ typed: Typed; robot: string; press: string }> {
  const body = await request.text();
  if (body.length > SAVE_LETTERS) throw new Refusal(WORDS.tooLong);
  let sent: unknown;
  try {
    sent = JSON.parse(body);
  } catch {
    throw outOfDate();
  }
  const { typed, robot, press } = (sent ?? {}) as Record<string, unknown>;
  // The form sends every box it has, so a missing one means the site has a newer form.
  if (!isTyped(typed) || !Object.keys(checks).every((n) => Object.hasOwn(typed, n)) || typeof robot !== "string" || !isPress(press)) throw outOfDate();
  return { typed, robot, press };
}

/**
 * The only way in for a save. Who it's for, where it came from, whether it's a person and every value are checked
 * before `work` runs.
 */
export function door<W extends Who, C extends Checks, T>(who: W, { name, checks }: FormRules<C>, work: (asked: Asked<W, C>) => Promise<T>) {
  if (/\W/.test(name)) throw new Error(`The form "${name}" needs a name of letters only: Google's robot check takes nothing else.`);
  return async (request: Request): Promise<Response> => {
    try {
      if (!ownPage(request)) throw outOfDate();
      const person = (await PEOPLE[who]()) as Person<W>;
      const { typed, robot, press } = await asked(request, checks);
      const read = readAll(checks, typed);
      if ("problems" in read) throw new Refusal(WORDS.someWrong, read);
      if (await isRobot(robot, name)) throw new Refusal(WORDS.robot);
      return answer({ ok: true, data: await work({ person, values: read.values, press }) }, STATUS.done);
    } catch (err) {
      if (err instanceof Refusal) return answer({ ok: false, refusal: err.message, ...err.why }, STATUS.refused);
      console.error(`Saving the form "${name}" failed`, err);
      // Nobody knows how far it got, so pressing again must be the same save.
      return answer({ ok: false, answered: false, refusal: WORDS.trouble }, STATUS.trouble);
    }
  };
}
