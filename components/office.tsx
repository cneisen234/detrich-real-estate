import { business } from "@/lib/detrich-real-estate";
import { TOWN_LINE } from "@/lib/links";

const { street, poBox } = business.address;

/** Where the office is and where its mail goes, a line each. */
export const Office = () => (
  <address>
    <p>{street}</p>
    <p>{poBox}</p>
    <p>{TOWN_LINE}</p>
  </address>
);
