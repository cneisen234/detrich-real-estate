import { door } from "@/lib/door";
import { contact } from "@/lib/forms";
import { tellOffice } from "@/lib/tell-office";

export const POST = door("anyone", contact, ({ values }) => tellOffice(`Message from ${values.name}`, values));
