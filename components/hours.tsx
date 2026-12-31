import { business } from "@/lib/detrich-real-estate";
import { weekRows } from "@/lib/hours";
import { OpenStatus } from "./open-status";
import { Rows } from "./rows";

export const Week = () => <Rows rows={weekRows(business.hours)} />;

/** Open or closed, and the whole week. */
export const Hours = () => (
  <div className="max-w-88">
    <OpenStatus />
    <Week />
  </div>
);
