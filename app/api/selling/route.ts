import { door } from "@/lib/door";
import { selling } from "@/lib/forms";
import { KINDS } from "@/lib/listing";
import { tellOffice } from "@/lib/tell-office";

export const POST = door("anyone", selling, ({ values }) =>
  tellOffice(`${values.name} has a property to sell`, values, [
    ["Address", values.address],
    ["What it is", KINDS.find((k) => k.key === values.kind)?.one ?? null],
  ]),
);
