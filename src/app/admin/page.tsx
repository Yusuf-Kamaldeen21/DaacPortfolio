import { getSessionUser, isStaffRole } from "@/lib/auth";
import { getStore, isDemoMode } from "@/lib/data/store";
import { AdminLogin } from "@/components/admin-login";
import { AdminDashboard } from "@/components/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const user = await getSessionUser();
  const demoMode = isDemoMode();

  if (!user || !isStaffRole(user.role)) {
    return <AdminLogin demoMode={demoMode} />;
  }

  const store = getStore();
  return <AdminDashboard initialStore={store} user={user} demoMode={demoMode} />;
}
