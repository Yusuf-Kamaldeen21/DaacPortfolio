"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  FileText,
  LogOut,
  MessageSquare,
  Send,
  ExternalLink,
} from "lucide-react";
import type { ClientPortalProject, ConsultationRequest } from "@/lib/types";
import type { SessionUser } from "@/lib/auth";
import { DaacLogo } from "@/components/daac-logo";
import { formatDate, formatDateTime } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

export function ClientPortalView({
  initialProjects,
  consultations,
  user,
  logoUrl,
}: {
  initialProjects: ClientPortalProject[];
  consultations: ConsultationRequest[];
  user: SessionUser;
  logoUrl?: string | null;
}) {
  const router = useRouter();
  const [projects, setProjects] = useState(initialProjects);
  const [messageText, setMessageText] = useState<Record<string, string>>({});
  const [feedbackText, setFeedbackText] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);

  const sendUpdate = async (
    projectId: string,
    type: "message" | "feedback",
    content: string
  ) => {
    if (!content.trim()) return;
    const res = await fetch("/api/portal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId, type, content }),
    });
    if (res.ok) {
      const data = (await res.json()) as { project: ClientPortalProject };
      setProjects((prev) =>
        prev.map((p) => (p.id === projectId ? data.project : p))
      );
      setNotice(type === "message" ? "Message sent." : "Feedback saved.");
      setTimeout(() => setNotice(null), 3000);
      if (type === "message") setMessageText((p) => ({ ...p, [projectId]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-surface text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/">
              <DaacLogo logoUrl={logoUrl} />
            </Link>
            <span className="rounded-full bg-navy/10 px-2.5 py-0.5 text-[10px] font-bold text-navy dark:bg-gold/15 dark:text-gold">
              Client Portal
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
            >
              Website <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/auth/logout", { method: "POST" });
                router.refresh();
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-surface"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
        <div>
          <h1 className="font-heading text-2xl font-extrabold sm:text-3xl">
            Welcome, {user.fullName}
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Track authorized engagements, milestones, deliverables and consultation appointments.
          </p>
          {notice && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {notice}
            </p>
          )}
        </div>

        {/* Projects */}
        <section className="space-y-6">
          <h2 className="font-heading text-xl font-bold">Active Engagements</h2>
          {projects.length === 0 ? (
            <div className="card-elevated rounded-2xl p-8 text-center text-sm text-muted-foreground">
              No active client engagements are currently linked to{" "}
              <strong>{user.email}</strong>.
            </div>
          ) : (
            projects.map((p) => (
              <div key={p.id} className="card-elevated rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-navy dark:text-gold">
                      {p.status}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-bold">{p.title}</h3>
                    <p className="text-xs text-muted-foreground">
                      {p.serviceCategory} • Consultant: <strong>{p.assignedConsultant}</strong>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Progress</p>
                    <p className="font-heading text-2xl font-extrabold tabular-nums text-navy dark:text-gold">
                      {p.progressPercent}%
                    </p>
                  </div>
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-navy to-gold"
                    style={{ width: `${p.progressPercent}%` }}
                  />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Milestones */}
                  <div className="rounded-2xl border border-border bg-surface p-5 space-y-3">
                    <h4 className="font-heading text-sm font-bold">Milestones</h4>
                    <ul className="space-y-2.5 text-xs">
                      {p.milestones.map((m) => (
                        <li key={m.id} className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2">
                            {m.status === "completed" ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <Clock className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span>{m.title}</span>
                          </span>
                          <span className="tabular-nums text-muted-foreground">
                            {formatDate(m.dueDate)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Documents & Invoices */}
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border bg-surface p-5 space-y-2.5">
                      <h4 className="flex items-center gap-2 font-heading text-sm font-bold">
                        <FileText className="h-4 w-4 text-accent" />
                        Documents &amp; Reports
                      </h4>
                      {p.documents.map((d) => (
                        <div key={d.id} className="flex items-center justify-between text-xs">
                          <span>{d.title}</span>
                          <span className="text-[11px] text-muted-foreground">{d.type}</span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-5 space-y-2.5">
                      <h4 className="font-heading text-sm font-bold">Invoices</h4>
                      {p.invoices.map((inv) => (
                        <div key={inv.id} className="flex items-center justify-between text-xs">
                          <span className="font-medium tabular-nums">{inv.invoiceNumber}</span>
                          <span className="capitalize rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-semibold">
                            {inv.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Communication thread */}
                <div className="border-t border-border pt-5 space-y-3">
                  <h4 className="flex items-center gap-2 font-heading text-sm font-bold">
                    <MessageSquare className="h-4 w-4 text-navy dark:text-gold" />
                    Consultant Communication
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {p.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className="rounded-xl border border-border bg-surface p-3 text-xs"
                      >
                        <p className="font-semibold">
                          {msg.senderName}{" "}
                          <span className="text-[10px] font-normal text-muted-foreground">
                            • {formatDateTime(msg.createdAt)}
                          </span>
                        </p>
                        <p className="mt-1 text-muted-foreground">{msg.body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={messageText[p.id] || ""}
                      onChange={(e) =>
                        setMessageText((prev) => ({ ...prev, [p.id]: e.target.value }))
                      }
                      placeholder="Write a message to your assigned consultant..."
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        sendUpdate(p.id, "message", messageText[p.id] || "")
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white dark:bg-gold dark:text-navy"
                    >
                      <Send className="h-3.5 w-3.5" /> Send
                    </button>
                  </div>
                </div>

                {/* Feedback */}
                <div className="border-t border-border pt-5 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={feedbackText[p.id] ?? p.feedback}
                    onChange={(e) =>
                      setFeedbackText((prev) => ({ ...prev, [p.id]: e.target.value }))
                    }
                    placeholder="Share optional engagement feedback..."
                    className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      sendUpdate(p.id, "feedback", feedbackText[p.id] ?? p.feedback)
                    }
                    className="rounded-lg border border-border px-4 py-2 text-xs font-semibold hover:bg-surface"
                  >
                    Save Feedback
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Consultation appointments */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold">Your Consultation Requests</h2>
          {consultations.length === 0 ? (
            <div className="card-elevated rounded-2xl p-6 text-xs text-muted-foreground">
              No consultation appointments linked to {user.email}.{" "}
              <Link href="/book-consultation" className="underline text-navy dark:text-gold">
                Book a consultation →
              </Link>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {consultations.map((c) => (
                <div key={c.id} className="card-elevated rounded-xl p-4 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="font-bold tabular-nums">{c.referenceNumber}</span>
                    <span className="uppercase font-bold text-accent">{c.status}</span>
                  </div>
                  <p className="font-medium">{c.serviceName}</p>
                  <p className="text-muted-foreground">
                    {c.preferredDate} • {c.preferredTime} ({c.consultationType})
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
