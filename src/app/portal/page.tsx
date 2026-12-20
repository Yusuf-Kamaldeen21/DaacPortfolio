import Link from "next/link";
import { getSessionUser, isStaffRole } from "@/lib/auth";
import { getStore, isDemoMode } from "@/lib/data/store";
import { AdminLogin } from "@/components/admin-login";
import { ClientPortalView } from "@/components/client-portal";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Client Portal",
  robots: { index: false, follow: false },
};

export default async function ClientPortalPage() {
  const store = getStore();
  if (!store.settings.enableClientPortal) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h1 className="font-heading text-2xl font-bold">Client Portal Disabled</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The modular client portal is currently turned off by the administrator.
        </p>
        <Link href="/" className="mt-5 text-sm font-semibold text-navy underline">
          Return Home
        </Link>
      </div>
    );
  }

  const user = await getSessionUser();
  if (!user) {
    return (
      <AdminLogin
        demoMode={isDemoMode()}
        title="Client Portal Sign In"
        subtitle="Access only your authorized projects, milestones and reports."
        demoHintEmail="client@example.org"
      />
    );
  }

  const projects = isStaffRole(user.role)
    ? store.clientProjects
    : store.clientProjects.filter(
        (p) => p.clientEmail.toLowerCase() === user.email.toLowerCase()
      );

  const consultations = isStaffRole(user.role)
    ? store.consultations
    : store.consultations.filter(
        (c) => c.email.toLowerCase() === user.email.toLowerCase()
      );

  return (
    <ClientPortalView
      initialProjects={projects}
      consultations={consultations}
      user={user}
      logoUrl={store.settings.logoUrl}
    />
  );
}
