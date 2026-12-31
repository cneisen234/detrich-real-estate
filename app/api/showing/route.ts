import { door } from "@/lib/door";
import { showing } from "@/lib/forms";
import { tellOffice } from "@/lib/tell-office";

export const POST = door("anyone", showing, ({ values }) => tellOffice(`${values.name} asked for a showing`, values));
