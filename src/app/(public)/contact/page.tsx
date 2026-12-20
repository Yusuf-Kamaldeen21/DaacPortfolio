import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Globe } from "lucide-react";
import { getStore } from "@/lib/data/store";
import { ContactForm } from "@/components/contact-form";
import { DaacLogo } from "@/components/daac-logo";
import { formatPhoneToWhatsApp } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact DAAC Data Consult at No. 23 Hadeija Road, CBN Quarters, Kano State, Nigeria.",
};

export default function ContactPage() {
  const { settings } = getStore();
  const whatsappConfirmed =
    settings.whatsappConfirmed ||
    process.env.NEXT_PUBLIC_WHATSAPP_CONFIRMED === "true";
  const mapConfirmed =
    settings.officeMapConfirmed ||
    process.env.NEXT_PUBLIC_OFFICE_MAP_CONFIRMED === "true";

  const waHref = `https://wa.me/${formatPhoneToWhatsApp(settings.whatsappNumber || settings.primaryPhone)}?text=${encodeURIComponent(
    "Hello DAAC Data Consult, I have a general enquiry."
  )}`;

  const socialEntries = Object.entries(settings.socialLinks).filter(
    ([, url]) => Boolean(url)
  );

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Get In Touch
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Reach out to DAAC Data Consult in Kano State, Nigeria for general
            enquiries, speaking invitations, institutional partnerships or consultancy
            scoping.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            {/* Business-card inspired executive contact card */}
            <div className="card-elevated card-ribbons overflow-hidden rounded-3xl">
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-4 border-b border-border pb-5">
                  <DaacLogo
                    logoUrl={settings.logoUrl}
                    variant="full"
                    className="w-28 shrink-0"
                  />
                  <div className="border-l-2 border-accent pl-4">
                    <p className="font-heading text-lg font-extrabold tracking-tight text-foreground">
                      {settings.managingDirector}
                    </p>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D47424] dark:text-gold">
                      MD / C.E.O
                    </p>
                  </div>
                </div>

                <h2 className="font-heading text-lg font-bold text-foreground">
                  Official Contact Details
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[#D47424]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Phone Numbers
                      </p>
                      <div className="mt-0.5 flex flex-col gap-0.5 font-medium tabular-nums">
                        <a
                          href={`tel:${settings.primaryPhone}`}
                          className="text-foreground hover:text-navy dark:hover:text-gold"
                        >
                          {settings.primaryPhone}
                        </a>
                        {settings.alternativePhone && (
                          <a
                            href={`tel:${settings.alternativePhone}`}
                            className="text-foreground hover:text-navy dark:hover:text-gold"
                          >
                            {settings.alternativePhone}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[#D47424]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${settings.email}`}
                        className="mt-0.5 inline-block font-medium text-foreground hover:text-navy dark:hover:text-gold break-all"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[#D47424]">
                      <Globe className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Website
                      </p>
                      <p className="mt-0.5 text-foreground">
                        {settings.website.replace(/^https?:\/\//, "")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[#D47424]">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Business Hours
                      </p>
                      <p className="mt-0.5 text-foreground">{settings.businessHours}</p>
                    </div>
                  </div>
                </div>

                {whatsappConfirmed ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                ) : (
                  <p className="rounded-xl border border-border bg-surface p-3 text-xs text-muted-foreground">
                    WhatsApp direct chat will activate once management confirms the
                    registered business number inside Admin Settings.
                  </p>
                )}

                {socialEntries.length > 0 && (
                  <div className="border-t border-border pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Social Channels
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {socialEntries.map(([name, url]) => (
                        <a
                          key={name}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold capitalize hover:bg-surface"
                        >
                          {name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Solid Navy address footer band inspired by page 4 of the business card */}
              <div className="flex items-start gap-2.5 bg-navy px-6 py-4 text-xs text-white sm:px-8">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{settings.address}</span>
              </div>
            </div>

            {/* Interactive location map (shown when office coordinates verified) */}
            <div className="card-elevated overflow-hidden rounded-3xl">
              {mapConfirmed && settings.officeLatitude && settings.officeLongitude ? (
                <iframe
                  title="DAAC Data Consult Office Location"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${settings.officeLongitude - 0.01},${settings.officeLatitude - 0.01},${settings.officeLongitude + 0.01},${settings.officeLatitude + 0.01}&layer=mapnik&marker=${settings.officeLatitude},${settings.officeLongitude}`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              ) : (
                <div className="p-6 text-center space-y-2">
                  <MapPin className="mx-auto h-7 w-7 text-accent" />
                  <h3 className="font-heading text-sm font-bold text-foreground">
                    Interactive Map Awaiting Pin Verification
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Once exact coordinates for <strong>{settings.address}</strong> are
                    verified and enabled in Admin Settings, the interactive map will
                    render here automatically.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
