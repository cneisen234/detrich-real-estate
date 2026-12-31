import { business } from "@/lib/detrich-real-estate";
import { thisYear } from "@/lib/dates";
import { CALL, DIRECTIONS } from "@/lib/links";
import { MENU } from "@/lib/pages";
import { ROBOT_KEY } from "@/lib/robot-check";
import { Anchor } from "./button";
import { HillBand } from "./hill-band";
import { Week } from "./hours";
import { Logo } from "./logo";
import { Office } from "./office";

export function Footer() {
  return (
    <footer data-footer>
      <HillBand plain />
      <div className="band-ink">
        <div data-columns className="wrap py-14">
          <Logo />
          <nav aria-label="Explore">
            <h2 className="label">Explore</h2>
            <ul>
              {MENU.map((l) => (
                <li key={l.href}>
                  <Anchor href={l.href}>{l.label}</Anchor>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="label">The office</h2>
            <Office />
            <p>
              <Anchor href={CALL}>{business.phone}</Anchor>
            </p>
            <p>
              <Anchor href={DIRECTIONS}>Directions</Anchor>
            </p>
          </div>
          <div>
            <h2 className="label">Office hours</h2>
            <Week />
          </div>
        </div>
        <div data-small-print className="wrap">
          <p>
            © {thisYear()} {business.legalName} · Equal Housing Opportunity
          </p>
          <p>Listings from Water Wonderland MLS</p>
          {ROBOT_KEY && (
            <p>
              Protected by reCAPTCHA. The Google <Anchor href="https://policies.google.com/privacy">Privacy Policy</Anchor> and{" "}
              <Anchor href="https://policies.google.com/terms">Terms of Service</Anchor> apply.
            </p>
          )}
          <p>
            <Anchor href="https://www.kindlingdigital.org/">Website by Kindling Digital</Anchor>
          </p>
        </div>
      </div>
    </footer>
  );
}
