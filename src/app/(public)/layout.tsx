import { getStore } from "@/lib/data/store";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { CookieConsentBanner } from "@/components/cookie-consent";

export const dynamic = "force-dynamic";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings } = getStore();
  const whatsappConfirmed =
    settings.whatsappConfirmed ||
    process.env.NEXT_PUBLIC_WHATSAPP_CONFIRMED === "true";

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <SiteHeader logoUrl={settings.logoUrl} tagline={settings.tagline} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} />
      <FloatingWhatsApp
        phone={settings.whatsappNumber || settings.primaryPhone}
        confirmed={whatsappConfirmed}
      />
      <CookieConsentBanner />
    </div>
  );
}
