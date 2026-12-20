"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Shield,
  Trash2,
  Upload,
  Users,
  XCircle,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  ApprovalStatus,
  ConsultationRequest,
  ConsultationStatus,
  DataStore,
} from "@/lib/types";
import type { SessionUser } from "@/lib/auth";
import { DaacLogo } from "@/components/daac-logo";
import { formatBytes, formatDateTime } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

type TabKey =
  | "overview"
  | "consultations"
  | "enquiries"
  | "services"
  | "projects"
  | "team"
  | "articles"
  | "metrics"
  | "media"
  | "settings"
  | "users";

const NAV_TABS: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "consultations", label: "Consultations", icon: CalendarCheck },
  { key: "enquiries", label: "Enquiries", icon: Inbox },
  { key: "services", label: "Services", icon: Briefcase },
  { key: "projects", label: "Projects & Cases", icon: FolderKanban },
  { key: "team", label: "Team", icon: Users },
  { key: "articles", label: "Insights", icon: FileText },
  { key: "metrics", label: "Metrics & Proof", icon: BarChart3 },
  { key: "media", label: "Media Library", icon: ImageIcon },
  { key: "settings", label: "Site Settings", icon: Settings },
  { key: "users", label: "Users & Logs", icon: Shield },
];

export function AdminDashboard({
  initialStore,
  user,
  demoMode,
}: {
  initialStore: DataStore;
  user: SessionUser;
  demoMode: boolean;
}) {
  const router = useRouter();
  const [store, setStore] = useState<DataStore>(initialStore);
  const [tab, setTab] = useState<TabKey>("overview");
  const [toast, setToast] = useState<string | null>(null);

  // Consultation filter state
  const [consultSearch, setConsultSearch] = useState("");
  const [consultFilter, setConsultFilter] = useState<string>("all");
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(initialStore.settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Quick-add modal states
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [newProjectIndustry, setNewProjectIndustry] = useState(
    initialStore.industries[0]?.name || "Technology"
  );
  const [newProjectService, setNewProjectService] = useState(
    initialStore.services[0]?.title || "Data Analysis and Visualization"
  );
  const [newTeamName, setNewTeamName] = useState("");
  const [newTeamRole, setNewTeamRole] = useState("");
  const [newArticleTitle, setNewArticleTitle] = useState("");
  const [newArticleCategory, setNewArticleCategory] = useState("Data Analytics");
  const [uploadCategory, setUploadCategory] = useState<
    "logo" | "project" | "team" | "article" | "document" | "general"
  >("general");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const refreshStore = async () => {
    const res = await fetch("/api/admin/store");
    if (res.ok) {
      const data = (await res.json()) as { store: DataStore };
      setStore(data.store);
      setSettingsForm(data.store.settings);
    }
  };

  const patchStore = async (payload: Record<string, unknown>, successMsg: string) => {
    const res = await fetch("/api/admin/store", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { store?: DataStore; error?: string };
    if (!res.ok) {
      showToast(data.error || "Action failed.");
      return false;
    }
    if (data.store) {
      setStore(data.store);
      setSettingsForm(data.store.settings);
    }
    showToast(successMsg);
    return true;
  };

  const updateConsultation = async (
    item: ConsultationRequest,
    updates: {
      status?: ConsultationStatus;
      internalNotes?: string;
      rescheduledDate?: string | null;
      rescheduledTime?: string | null;
    }
  ) => {
    const res = await fetch(`/api/consultations/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      await refreshStore();
      showToast(`Updated ${item.referenceNumber}`);
    } else {
      showToast("Failed to update consultation.");
    }
  };

  const updateEnquiryStatus = async (
    id: string,
    status: "unread" | "read" | "responded" | "archived"
  ) => {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await refreshStore();
      showToast(`Enquiry marked ${status}`);
    }
  };

  const handleUpload = async (
    file: File,
    category: "logo" | "project" | "team" | "article" | "document" | "general"
  ) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("category", category);
    fd.append("scope", "admin");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok) {
      showToast(data.error || "Upload failed");
      return null;
    }
    await refreshStore();
    showToast("File uploaded successfully");
    return data.url || null;
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  };

  const filteredConsultations = useMemo(() => {
    const q = consultSearch.trim().toLowerCase();
    return store.consultations.filter((c) => {
      if (consultFilter !== "all" && c.status !== consultFilter) return false;
      if (
        q &&
        !c.referenceNumber.toLowerCase().includes(q) &&
        !c.fullName.toLowerCase().includes(q) &&
        !c.email.toLowerCase().includes(q) &&
        !c.serviceName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [store.consultations, consultSearch, consultFilter]);

  const stats = {
    enquiries: store.enquiries.length,
    unreadEnquiries: store.enquiries.filter((e) => e.status === "unread").length,
    consultations: store.consultations.length,
    pendingConsults: store.consultations.filter((c) => c.status === "pending").length,
    completedConsults: store.consultations.filter((c) => c.status === "completed").length,
    publishedProjects: store.projects.filter(
      (p) => p.status === "published" && p.verified
    ).length,
    publishedArticles: store.articles.filter((a) => a.status === "published").length,
  };

  return (
    <div className="min-h-screen bg-surface text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <DaacLogo logoUrl={store.settings.logoUrl} />
            </Link>
            <span className="hidden rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:inline-flex">
              Admin Console
            </span>
            {demoMode && (
              <span className="hidden rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold text-navy dark:text-gold md:inline-flex">
                Local Demo Store
              </span>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
            >
              View Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <div className="hidden md:flex flex-col text-right leading-tight">
              <span className="text-xs font-semibold">{user.fullName}</span>
              <span className="text-[10px] capitalize text-muted-foreground">
                {user.role.replace("_", " ")}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-surface"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-navy px-4 py-3 text-xs font-semibold text-white shadow-xl border border-gold/40"
        >
          {toast}
        </div>
      )}

      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 xl:col-span-2">
          <nav className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {NAV_TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={
                    active
                      ? "inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-navy px-3.5 py-2.5 text-left text-xs font-bold text-white dark:bg-gold dark:text-navy"
                      : "inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium text-muted-foreground hover:bg-background hover:text-foreground"
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.key === "consultations" && stats.pendingConsults > 0 && (
                    <span className="ml-auto rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                      {stats.pendingConsults}
                    </span>
                  )}
                  {item.key === "enquiries" && stats.unreadEnquiries > 0 && (
                    <span className="ml-auto rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                      {stats.unreadEnquiries}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9 xl:col-span-10 space-y-6">
          {/* ---------------- OVERVIEW ---------------- */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-heading text-2xl font-extrabold">
                  Dashboard Overview
                </h1>
                <p className="text-xs text-muted-foreground">
                  Manage public content, verify credentials and review incoming consultation requests.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: "Total Enquiries", value: stats.enquiries, note: `${stats.unreadEnquiries} unread` },
                  { label: "Consultation Requests", value: stats.consultations, note: `${stats.pendingConsults} pending approval` },
                  { label: "Completed Appointments", value: stats.completedConsults, note: "Verified completions" },
                  { label: "Published Projects", value: stats.publishedProjects, note: "Verified & visible publicly" },
                  { label: "Published Articles", value: stats.publishedArticles, note: "Insights & resources" },
                  { label: "Newsletter Subscribers", value: store.newsletter.length, note: "Consent-recorded" },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="card-elevated rounded-2xl p-5"
                  >
                    <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
                    <p className="mt-2 font-heading text-3xl font-extrabold tabular-nums text-navy dark:text-gold">
                      {card.value}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{card.note}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 xl:grid-cols-12">
                <div className="card-elevated rounded-2xl p-5 xl:col-span-7">
                  <h2 className="font-heading text-base font-bold">
                    Activity Snapshot (Enquiries &amp; Bookings)
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    Live submission totals (historical visitor tracking activates with Google Analytics).
                  </p>
                  <div className="mt-4 h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={store.analytics.monthlyVisitors}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.2)" />
                        <XAxis dataKey="month" fontSize={12} />
                        <YAxis allowDecimals={false} fontSize={12} />
                        <Tooltip />
                        <Bar dataKey="enquiries" name="Enquiries" fill="#07154D" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="bookings" name="Consultations" fill="#F5B51B" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="card-elevated rounded-2xl p-5 xl:col-span-5">
                  <h2 className="flex items-center gap-2 font-heading text-base font-bold">
                    <Activity className="h-4 w-4 text-accent" />
                    Recent Activity
                  </h2>
                  <ul className="mt-4 space-y-3 max-h-64 overflow-y-auto pr-1">
                    {store.activityLogs.slice(0, 8).map((log) => (
                      <li
                        key={log.id}
                        className="rounded-lg border border-border bg-surface p-3 text-xs"
                      >
                        <p className="font-semibold text-foreground">{log.action}</p>
                        <p className="mt-0.5 text-muted-foreground">{log.details}</p>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {log.actorEmail} • {formatDateTime(log.createdAt)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* ---------------- CONSULTATIONS ---------------- */}
          {tab === "consultations" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-heading text-2xl font-extrabold">
                    Consultation Management
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Review, approve, reschedule or decline requests. Export records to CSV anytime.
                  </p>
                </div>
                <a
                  href="/api/consultations/export"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-navy-700 dark:bg-gold dark:text-navy"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  value={consultSearch}
                  onChange={(e) => setConsultSearch(e.target.value)}
                  placeholder="Search reference, name, email or service..."
                  className="flex-1 min-w-[220px] rounded-lg border border-border bg-background px-3.5 py-2 text-sm"
                />
                <select
                  value={consultFilter}
                  onChange={(e) => setConsultFilter(e.target.value)}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rescheduled">Rescheduled</option>
                  <option value="completed">Completed</option>
                  <option value="declined">Declined</option>
                </select>
              </div>

              {filteredConsultations.length === 0 ? (
                <div className="card-elevated rounded-2xl p-10 text-center text-sm text-muted-foreground">
                  No consultation requests yet. New submissions from{" "}
                  <Link href="/book-consultation" className="underline">
                    /book-consultation
                  </Link>{" "}
                  will appear here immediately.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredConsultations.map((c) => (
                    <div key={c.id} className="card-elevated rounded-2xl p-5 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-heading text-sm font-extrabold text-navy dark:text-gold tabular-nums">
                              {c.referenceNumber}
                            </span>
                            <span className="rounded-full bg-surface border border-border px-2.5 py-0.5 text-[10px] font-bold uppercase">
                              {c.status}
                            </span>
                            <span className="text-xs text-muted-foreground capitalize">
                              • {c.consultationType}
                            </span>
                          </div>
                          <h3 className="mt-1 font-heading text-base font-bold">
                            {c.fullName}{" "}
                            {c.organizationName && (
                              <span className="font-normal text-muted-foreground">
                                ({c.organizationName})
                              </span>
                            )}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {c.email} • {c.phone} • <strong>{c.serviceName}</strong>
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                            Preferred: <strong>{c.preferredDate}</strong> at{" "}
                            <strong>{c.preferredTime}</strong>
                            {c.estimatedBudget ? ` • Budget: ${c.estimatedBudget}` : ""}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => updateConsultation(c, { status: "approved" })}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => updateConsultation(c, { status: "rescheduled" })}
                            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
                          >
                            Reschedule
                          </button>
                          <button
                            type="button"
                            onClick={() => updateConsultation(c, { status: "completed" })}
                            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
                          >
                            Complete
                          </button>
                          <button
                            type="button"
                            onClick={() => updateConsultation(c, { status: "declined" })}
                            className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Decline
                          </button>
                        </div>
                      </div>

                      <p className="rounded-xl bg-surface p-3 text-xs leading-relaxed text-muted-foreground">
                        {c.projectDescription}
                      </p>

                      {c.attachmentUrl && (
                        <a
                          href={c.attachmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline dark:text-gold"
                        >
                          Attachment: {c.attachmentName || "View file"}
                        </a>
                      )}

                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={notesDraft[c.id] ?? c.internalNotes}
                          onChange={(e) =>
                            setNotesDraft((prev) => ({ ...prev, [c.id]: e.target.value }))
                          }
                          placeholder="Add internal review notes..."
                          className="flex-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateConsultation(c, {
                              internalNotes: notesDraft[c.id] ?? c.internalNotes,
                            })
                          }
                          className="rounded-lg bg-navy px-4 py-1.5 text-xs font-semibold text-white dark:bg-gold dark:text-navy"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ---------------- ENQUIRIES ---------------- */}
          {tab === "enquiries" && (
            <div className="space-y-5">
              <h1 className="font-heading text-2xl font-extrabold">
                Contact Enquiries
              </h1>
              {store.enquiries.length === 0 ? (
                <div className="card-elevated rounded-2xl p-10 text-center text-sm text-muted-foreground">
                  No contact messages received yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {store.enquiries.map((e) => (
                    <div key={e.id} className="card-elevated rounded-2xl p-5 space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <span className="rounded-full bg-surface border border-border px-2.5 py-0.5 text-[10px] font-bold uppercase">
                            {e.status}
                          </span>
                          <h3 className="mt-1.5 font-heading text-base font-bold">
                            {e.subject}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {e.fullName} {e.organization ? `(${e.organization})` : ""} •{" "}
                            <a href={`mailto:${e.email}`} className="underline">
                              {e.email}
                            </a>{" "}
                            {e.phone ? `• ${e.phone}` : ""}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(["read", "responded", "archived"] as const).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => updateEnquiryStatus(e.id, st)}
                              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold capitalize hover:bg-surface"
                            >
                              Mark {st}
                            </button>
                          ))}
                        </div>
                      </div>
                      <p className="rounded-xl bg-surface p-3 text-xs leading-relaxed text-muted-foreground">
                        {e.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ---------------- SERVICES CMS ---------------- */}
          {tab === "services" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-heading text-2xl font-extrabold">
                  Services Management
                </h1>
                <p className="text-xs text-muted-foreground">
                  Approve proposed service categories, toggle verification status or unpublish items.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {store.services.map((srv) => (
                  <div key={srv.id} className="card-elevated rounded-2xl p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-heading text-base font-bold">{srv.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {srv.shortDescription}
                        </p>
                      </div>
                      <span
                        className={
                          srv.verified
                            ? "shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800"
                            : "shrink-0 rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold text-navy dark:text-gold"
                        }
                      >
                        {srv.verified ? "Approved" : "Proposed"}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          patchStore(
                            {
                              action: "upsert",
                              entity: "services",
                              payload: { ...srv, verified: !srv.verified },
                            },
                            srv.verified ? "Marked as proposed" : "Service approved"
                          )
                        }
                        className="rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white dark:bg-gold dark:text-navy"
                      >
                        {srv.verified ? "Mark Proposed" : "Confirm / Approve"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          patchStore(
                            {
                              action: "upsert",
                              entity: "services",
                              payload: {
                                ...srv,
                                status:
                                  srv.status === "published" ? "draft" : "published",
                              },
                            },
                            "Updated visibility"
                          )
                        }
                        className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
                      >
                        {srv.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- PROJECTS CMS ---------------- */}
          {tab === "projects" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-heading text-2xl font-extrabold">
                  Projects &amp; Case Studies
                </h1>
                <p className="text-xs text-muted-foreground">
                  Only projects marked both <strong>Verified</strong> and <strong>Published</strong> appear on the public website.
                </p>
              </div>

              <div className="card-elevated rounded-2xl p-5 space-y-3">
                <h2 className="font-heading text-sm font-bold flex items-center gap-2">
                  <Plus className="h-4 w-4 text-accent" />
                  Create Draft Case Study
                </h2>
                <div className="grid gap-3 sm:grid-cols-4">
                  <input
                    type="text"
                    value={newProjectTitle}
                    onChange={(e) => setNewProjectTitle(e.target.value)}
                    placeholder="Project title..."
                    className="sm:col-span-2 rounded-lg border border-border bg-background px-3 py-2 text-xs"
                  />
                  <select
                    value={newProjectIndustry}
                    onChange={(e) => setNewProjectIndustry(e.target.value)}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
                  >
                    {store.industries.map((i) => (
                      <option key={i.id} value={i.name}>{i.name}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!newProjectTitle.trim()) return;
                      const ok = await patchStore(
                        {
                          action: "upsert",
                          entity: "projects",
                          payload: {
                            title: newProjectTitle.trim(),
                            industry: newProjectIndustry,
                            serviceCategory: newProjectService,
                            year: new Date().getFullYear(),
                            projectType: "Consultancy Engagement",
                            clientName: "Anonymized Client",
                            anonymized: true,
                            overview: "Draft overview — complete verified details before publishing.",
                            executiveSummary: "",
                            background: "",
                            challenges: [],
                            objectives: [],
                            methodology: [],
                            toolsUsed: [],
                            solutionsDelivered: [],
                            outcomes: [],
                            recommendations: [],
                            imageUrl: null,
                            featured: false,
                            status: "draft" as ApprovalStatus,
                            verified: false,
                          },
                        },
                        "Draft case study created"
                      );
                      if (ok) {
                        setNewProjectTitle("");
                        setNewProjectService(store.services[0]?.title || "");
                      }
                    }}
                    className="rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white dark:bg-gold dark:text-navy"
                  >
                    Add Draft
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {store.projects.map((p) => (
                  <div key={p.id} className="card-elevated rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold text-accent">
                        {p.industry} • {p.serviceCategory} • {p.year}
                      </p>
                      <h3 className="mt-1 font-heading text-base font-bold">{p.title}</h3>
                      <p className="text-xs text-muted-foreground">
                        Status: <strong>{p.status}</strong> • Verified:{" "}
                        <strong>{p.verified ? "Yes (Public Eligible)" : "No (Hidden)"}</strong>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          patchStore(
                            {
                              action: "upsert",
                              entity: "projects",
                              payload: { ...p, verified: !p.verified },
                            },
                            p.verified ? "Marked unverified" : "Project verified"
                          )
                        }
                        className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
                      >
                        {p.verified ? "Unverify" : "Verify"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          patchStore(
                            {
                              action: "upsert",
                              entity: "projects",
                              payload: {
                                ...p,
                                status: p.status === "published" ? "draft" : "published",
                              },
                            },
                            "Updated project status"
                          )
                        }
                        className="rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white dark:bg-gold dark:text-navy"
                      >
                        {p.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          patchStore(
                            { action: "delete", entity: "projects", id: p.id },
                            "Project deleted"
                          )
                        }
                        className="rounded-lg border border-red-300 px-2.5 py-1.5 text-red-600 hover:bg-red-50"
                        aria-label="Delete project"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- TEAM CMS ---------------- */}
          {tab === "team" && (
            <div className="space-y-6">
              <h1 className="font-heading text-2xl font-extrabold">
                Leadership &amp; Team Management
              </h1>

              <div className="card-elevated rounded-2xl p-5 flex flex-wrap gap-3">
                <input
                  type="text"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  placeholder="Full name"
                  className="flex-1 min-w-[180px] rounded-lg border border-border bg-background px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={newTeamRole}
                  onChange={(e) => setNewTeamRole(e.target.value)}
                  placeholder="Role / Title (e.g. Senior Analyst)"
                  className="flex-1 min-w-[180px] rounded-lg border border-border bg-background px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={async () => {
                    if (!newTeamName.trim() || !newTeamRole.trim()) return;
                    const ok = await patchStore(
                      {
                        action: "upsert",
                        entity: "team",
                        payload: {
                          name: newTeamName.trim(),
                          role: newTeamRole.trim(),
                          department: "Consultancy",
                          isLeadership: false,
                          photoUrl: null,
                          bio: "Add verified biography before publishing.",
                          qualifications: [],
                          certifications: [],
                          expertise: [],
                          experienceSummary: "",
                          achievements: [],
                          linkedinUrl: "",
                          email: "",
                          phone: "",
                          displayOrder: store.team.length + 1,
                          status: "draft",
                          verified: false,
                        },
                      },
                      "Added team member draft"
                    );
                    if (ok) {
                      setNewTeamName("");
                      setNewTeamRole("");
                    }
                  }}
                  className="rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white dark:bg-gold dark:text-navy"
                >
                  Add Team Member
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {store.team.map((m) => (
                  <div key={m.id} className="card-elevated rounded-2xl p-5 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-heading text-base font-bold">{m.name}</h3>
                        <p className="text-xs text-accent font-semibold">{m.role}</p>
                        <p className="text-[11px] text-muted-foreground mt-1">
                          Status: {m.status} • Photo: {m.photoUrl ? "Uploaded" : "Pending"}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            patchStore(
                              {
                                action: "upsert",
                                entity: "team",
                                payload: {
                                  ...m,
                                  status: m.status === "published" ? "draft" : "published",
                                },
                              },
                              "Updated team visibility"
                            )
                          }
                          className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
                        >
                          {m.status === "published" ? "Unpublish" : "Publish"}
                        </button>
                        {!m.isLeadership && (
                          <button
                            type="button"
                            onClick={() =>
                              patchStore(
                                { action: "delete", entity: "team", id: m.id },
                                "Removed team member"
                              )
                            }
                            className="rounded-lg border border-red-300 px-2.5 py-1.5 text-red-600"
                            aria-label="Delete team member"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border bg-surface px-3 py-1.5 text-[11px] font-medium hover:border-navy/40">
                      <Upload className="h-3.5 w-3.5" />
                      Upload Profile Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const url = await handleUpload(file, "team");
                          if (url) {
                            await patchStore(
                              {
                                action: "upsert",
                                entity: "team",
                                payload: { ...m, photoUrl: url },
                              },
                              "Profile photo updated"
                            );
                          }
                        }}
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- ARTICLES CMS ---------------- */}
          {tab === "articles" && (
            <div className="space-y-6">
              <h1 className="font-heading text-2xl font-extrabold">
                Insights &amp; Articles
              </h1>
              <div className="card-elevated rounded-2xl p-5 flex flex-wrap gap-3">
                <input
                  type="text"
                  value={newArticleTitle}
                  onChange={(e) => setNewArticleTitle(e.target.value)}
                  placeholder="Article title..."
                  className="flex-1 min-w-[220px] rounded-lg border border-border bg-background px-3 py-2 text-xs"
                />
                <select
                  value={newArticleCategory}
                  onChange={(e) => setNewArticleCategory(e.target.value)}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
                >
                  <option>Data Analytics</option>
                  <option>Business Intelligence</option>
                  <option>Research</option>
                  <option>Business Strategy</option>
                  <option>Technology</option>
                  <option>Industry Insights</option>
                  <option>Professional Development</option>
                </select>
                <button
                  type="button"
                  onClick={async () => {
                    if (!newArticleTitle.trim()) return;
                    const ok = await patchStore(
                      {
                        action: "upsert",
                        entity: "articles",
                        payload: {
                          title: newArticleTitle.trim(),
                          category: newArticleCategory,
                          excerpt: "Draft excerpt awaiting editorial review.",
                          content: "Write full article content here before publishing.",
                          authorId: "tm-alex-aliyu",
                          authorName: "DAAC Editorial Team",
                          authorRole: "Consultancy Research Desk",
                          coverImageUrl: null,
                          resourceFileUrl: null,
                          resourceFileName: null,
                          readingTimeMinutes: 3,
                          featured: false,
                          tags: [newArticleCategory],
                          status: "draft",
                          publishedAt: null,
                        },
                      },
                      "Draft article created"
                    );
                    if (ok) setNewArticleTitle("");
                  }}
                  className="rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white dark:bg-gold dark:text-navy"
                >
                  New Draft
                </button>
              </div>
              <div className="space-y-3">
                {store.articles.map((art) => (
                  <div key={art.id} className="card-elevated rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold text-accent">
                        {art.category} • {art.status}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold">{art.title}</h3>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          patchStore(
                            {
                              action: "upsert",
                              entity: "articles",
                              payload: {
                                ...art,
                                status: art.status === "published" ? "draft" : "published",
                                publishedAt: art.publishedAt || new Date().toISOString(),
                              },
                            },
                            "Article status updated"
                          )
                        }
                        className="rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white dark:bg-gold dark:text-navy"
                      >
                        {art.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          patchStore(
                            { action: "delete", entity: "articles", id: art.id },
                            "Article deleted"
                          )
                        }
                        className="rounded-lg border border-red-300 px-2.5 py-1.5 text-red-600"
                        aria-label="Delete article"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- METRICS & PROOF ---------------- */}
          {tab === "metrics" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-heading text-2xl font-extrabold">
                  Impact Statistics &amp; Verification Guard
                </h1>
                <p className="text-xs text-muted-foreground">
                  Unverified numbers stay completely hidden from the public website until you verify and enable visibility below.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {store.metrics.map((m) => (
                  <div key={m.id} className="card-elevated rounded-2xl p-5 space-y-3">
                    <p className="text-xs font-bold text-foreground">{m.label}</p>
                    <input
                      type="text"
                      defaultValue={m.value}
                      aria-label={`${m.label} value`}
                      onBlur={(e) => {
                        if (e.target.value !== m.value) {
                          patchStore(
                            {
                              action: "upsert",
                              entity: "metrics",
                              payload: { ...m, value: e.target.value },
                            },
                            `Updated ${m.label}`
                          );
                        }
                      }}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-lg font-extrabold tabular-nums"
                    />
                    <p className="text-[11px] text-muted-foreground">{m.description}</p>
                    <button
                      type="button"
                      onClick={() =>
                        patchStore(
                          {
                            action: "upsert",
                            entity: "metrics",
                            payload: {
                              ...m,
                              verified: !m.verified,
                              showOnPublic: !m.showOnPublic,
                            },
                          },
                          m.showOnPublic ? "Hidden from public site" : "Published to homepage"
                        )
                      }
                      className={
                        m.verified && m.showOnPublic
                          ? "w-full rounded-lg bg-emerald-600 py-2 text-xs font-bold text-white"
                          : "w-full rounded-lg border border-border py-2 text-xs font-semibold hover:bg-surface"
                      }
                    >
                      {m.verified && m.showOnPublic
                        ? "Verified & Visible Publicly"
                        : "Hidden — Verify & Publish"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- MEDIA LIBRARY ---------------- */}
          {tab === "media" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-heading text-2xl font-extrabold">Media Library</h1>
                  <p className="text-xs text-muted-foreground">
                    Upload official logo, team photos, PDF company profile and project imagery directly.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={uploadCategory}
                    onChange={(e) =>
                      setUploadCategory(e.target.value as typeof uploadCategory)
                    }
                    className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
                  >
                    <option value="logo">Logo</option>
                    <option value="project">Project Image</option>
                    <option value="team">Team Photo</option>
                    <option value="article">Article Cover</option>
                    <option value="document">Document / PDF</option>
                    <option value="general">General</option>
                  </select>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white dark:bg-gold dark:text-navy">
                    <Upload className="h-4 w-4" />
                    Upload File
                    <input
                      type="file"
                      className="sr-only"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        await handleUpload(file, uploadCategory);
                      }}
                    />
                  </label>
                </div>
              </div>

              {store.media.length === 0 ? (
                <div className="card-elevated rounded-2xl p-10 text-center text-sm text-muted-foreground">
                  No files uploaded yet. Upload your official DAAC Data Consult logo here or inside Site Settings.
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {store.media.map((asset) => (
                    <div key={asset.id} className="card-elevated rounded-xl p-4 space-y-2">
                      <p className="truncate text-xs font-bold">{asset.originalName}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {asset.category} • {formatBytes(asset.sizeBytes)}
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <a
                          href={asset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-navy underline dark:text-gold"
                        >
                          Open
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            patchStore(
                              { action: "delete", entity: "media", id: asset.id },
                              "Removed media record"
                            )
                          }
                          className="text-red-600"
                          aria-label="Delete asset"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ---------------- SETTINGS ---------------- */}
          {tab === "settings" && (
            <div className="space-y-6">
              <h1 className="font-heading text-2xl font-extrabold">
                Website Settings &amp; Branding
              </h1>

              <div className="card-elevated rounded-2xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <h2 className="font-heading text-base font-bold">
                      Official Organization Logo
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Upload the extracted logo from your business card (PNG/SVG/WebP). Replaces the temporary mark sitewide.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white dark:bg-gold dark:text-navy">
                    <Upload className="h-4 w-4" />
                    Upload Logo
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await handleUpload(file, "logo");
                        if (url) {
                          setSettingsForm((prev) => ({ ...prev, logoUrl: url }));
                          await patchStore(
                            {
                              action: "update_section",
                              section: "settings",
                              payload: { logoUrl: url },
                            },
                            "Official logo updated sitewide"
                          );
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { key: "organizationName", label: "Organization Name" },
                    { key: "tagline", label: "Tagline" },
                    { key: "primaryPhone", label: "Primary Phone" },
                    { key: "alternativePhone", label: "Alternative Phone" },
                    { key: "email", label: "Official Email" },
                    { key: "businessHours", label: "Business Hours" },
                    { key: "address", label: "Office Address" },
                    { key: "whatsappNumber", label: "WhatsApp Business Number" },
                  ].map((field) => (
                    <div key={field.key} className="space-y-1">
                      <label className="text-xs font-semibold text-foreground">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={String(settingsForm[field.key as keyof typeof settingsForm] ?? "")}
                        onChange={(e) =>
                          setSettingsForm((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
                  <label className="flex items-center gap-2.5 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={settingsForm.whatsappConfirmed}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          whatsappConfirmed: e.target.checked,
                        }))
                      }
                      className="accent-navy"
                    />
                    WhatsApp business number confirmed (enables direct chat links)
                  </label>
                  <label className="flex items-center gap-2.5 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={settingsForm.officeMapConfirmed}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          officeMapConfirmed: e.target.checked,
                        }))
                      }
                      className="accent-navy"
                    />
                    Office map coordinates verified (shows interactive map on Contact)
                  </label>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    disabled={savingSettings}
                    onClick={async () => {
                      setSavingSettings(true);
                      await patchStore(
                        {
                          action: "update_section",
                          section: "settings",
                          payload: settingsForm as unknown as Record<string, unknown>,
                        },
                        "Website settings saved"
                      );
                      setSavingSettings(false);
                    }}
                    className="rounded-lg bg-navy px-6 py-2.5 text-sm font-bold text-white hover:bg-navy-700 disabled:opacity-60 dark:bg-gold dark:text-navy"
                  >
                    {savingSettings ? "Saving..." : "Save Settings"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ---------------- USERS & LOGS ---------------- */}
          {tab === "users" && (
            <div className="space-y-6">
              <h1 className="font-heading text-2xl font-extrabold">
                Users, RBAC &amp; Activity Logs
              </h1>
              <div className="card-elevated overflow-hidden rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-surface">
                    <tr>
                      <th className="px-4 py-3 font-bold">Name</th>
                      <th className="px-4 py-3 font-bold">Email</th>
                      <th className="px-4 py-3 font-bold">Role</th>
                      <th className="px-4 py-3 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {store.users.map((u) => (
                      <tr key={u.id} className="border-b border-border/60 last:border-0">
                        <td className="px-4 py-3 font-medium">{u.fullName}</td>
                        <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                        <td className="px-4 py-3 capitalize">
                          {u.role.replace("_", " ")}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={
                              u.active
                                ? "rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800"
                                : "rounded-full bg-surface border border-border px-2 py-0.5 text-muted-foreground"
                            }
                          >
                            {u.active ? "Active" : "Inactive"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="card-elevated rounded-2xl p-5">
                <h2 className="font-heading text-base font-bold mb-3">
                  Audit Activity Log
                </h2>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {store.activityLogs.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-lg border border-border bg-surface p-3 text-xs flex flex-wrap justify-between gap-2"
                    >
                      <div>
                        <span className="font-bold">{log.action}</span> —{" "}
                        <span className="text-muted-foreground">{log.details}</span>
                      </div>
                      <span className="text-[11px] text-muted-foreground tabular-nums">
                        {log.actorEmail} • {formatDateTime(log.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
