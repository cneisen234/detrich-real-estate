import type { Metadata } from "next";
import MessageForm from "@/components/MessageForm";
import { OpenLine } from "@/components/OpenStatus";
import { detrich, directionsHref, mapsEmbed } from "@/lib/detrich";
import { hoursList } from "@/lib/time";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, write or stop by the Detrich Real Estate office at 607 S. Morenci Avenue in Mio, Michigan.",
};

export default function Contact() {
  const agent = detrich.agents[0];

  return (
    <>
      <section className="py-12 md:py-16 lg:py-20">
        <div className="wrap">
          <h1 className="display text-[44px] sm:text-[56px] lg:text-[68px]">Contact us</h1>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            {/* The office: address, phone, email, hours. */}
            <div className="space-y-8">
              <div>
                <p className="label">Office</p>
                <p className="mt-2 text-[19px] font-bold">{detrich.street}</p>
                <p className="text-[19px] text-ink-2">
                  {detrich.poBox}
                  <br />
                  {detrich.city}, Michigan {detrich.zip}
                </p>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="label">Phone</p>
                  <a href={detrich.phoneHref} className="mt-2 block text-[19px] font-bold underline-offset-4 hover:underline">
                    {detrich.phone}
                  </a>
                  <p className="text-ink-2">
                    {agent.name}, {agent.title}
                  </p>
                </div>
                <div>
                  <p className="label">Email</p>
                  <a
                    href={`mailto:${detrich.email}`}
                    className="mt-2 block break-all text-[19px] font-bold underline-offset-4 hover:underline"
                  >
                    {detrich.email}
                  </a>
                </div>
              </div>
              <div>
                <p className="label">Hours</p>
                <div className="mt-2">
                  <OpenLine />
                </div>
                <ul className="mt-3 max-w-[22rem] space-y-1 text-ink-2">
                  {hoursList.map((h) => (
                    <li key={h.days} className="flex justify-between gap-4 border-b border-rule pb-1">
                      <span>{h.days}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Message form. */}
            <div>
              <h2 className="display text-[30px] md:text-[34px]">Send a message</h2>
              <div className="mt-5 rounded-[16px] border-[1.5px] border-rule bg-paper p-5 md:p-7">
                <MessageForm submitLabel="Send" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map, with the business name on the pin. */}
      <section className="band-stone py-14 md:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="display text-[34px] md:text-[44px]">Directions</h2>
            <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              Open in Google Maps
            </a>
          </div>
          <div className="mt-6 rounded-[18px] border-[1.5px] border-rule bg-paper p-2.5">
            <iframe
              title={`Map to ${detrich.name}, ${detrich.street}, ${detrich.city}`}
              src={mapsEmbed}
              className="block aspect-[4/3] w-full rounded-[12px] border-0 md:aspect-[21/9]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
