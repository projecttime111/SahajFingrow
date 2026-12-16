"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Mark, Wordmark } from "@/components/Logo";
import { STATUSES, type Lead } from "@/lib/leads";

const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) : "";

function toCsv(rows: Lead[]) {
  const cols: (keyof Lead)[] = ["createdAt", "source", "name", "phone", "email", "company", "interest", "message", "meetingLabel", "status", "notes", "lang", "page"];
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

export default function AdminPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [source, setSource] = useState("All");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/leads", { cache: "no-store" });
    if (res.status === 401) return router.replace("/admin/login");
    const data = await res.json().catch(() => ({}));
    if (!res.ok) setError(data.error || "Could not load leads.");
    else {
      setLeads((data.leads as Lead[]).sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1)));
      setConfigured(data.configured !== false);
    }
    setLoading(false);
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  async function update(id: string, patch: Partial<Pick<Lead, "status" | "notes">>) {
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    const res = await fetch("/api/admin/leads", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...patch }) });
    if (!res.ok) setError("Saving failed. Refresh and try again.");
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  function exportCsv() {
    const blob = new Blob(["﻿" + toCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `sahaj-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return leads.filter(
      (l) =>
        (status === "All" || l.status === status) &&
        (source === "All" || l.source === source) &&
        (!s || [l.name, l.phone, l.email, l.company, l.message, l.interest].join(" ").toLowerCase().includes(s))
    );
  }, [leads, q, status, source]);

  const now = Date.now();
  const weekAgo = now - 7 * 86400000;
  const upcoming = leads.filter((l) => l.meetingStart && Date.parse(l.meetingStart) > now).sort((a, b) => (a.meetingStart > b.meetingStart ? 1 : -1));
  const stats = [
    ["Total leads", leads.length],
    ["New", leads.filter((l) => l.status === "New").length],
    ["Last 7 days", leads.filter((l) => Date.parse(l.createdAt) > weekAgo).length],
    ["Upcoming calls", upcoming.length],
  ] as const;

  return (
    <>
      <header className="admin-top">
        <div className="wrap">
          <span className="brand" style={{ color: "#fff" }}>
            <Mark dark />
            <Wordmark />
            <span style={{ opacity: 0.7, fontWeight: 600 }}>· Leads</span>
          </span>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn btn-sm btn-ghost" style={{ color: "#fff", borderColor: "rgba(255,255,255,.3)" }} onClick={load}>
              Refresh
            </button>
            <button className="btn btn-sm btn-primary" onClick={exportCsv} disabled={!filtered.length}>
              Export CSV
            </button>
            <button className="btn btn-sm btn-ghost" style={{ color: "#fff", borderColor: "rgba(255,255,255,.3)" }} onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="wrap" style={{ display: "flex", flexDirection: "column", gap: 24, paddingBlock: 28 }}>
        {!configured && (
          <p className="banner">Google Sheets isn&apos;t connected yet. Set SHEETS_WEBHOOK_URL and SHEETS_SECRET (see README) and leads will appear here.</p>
        )}
        {error && (
          <p className="banner" role="alert">
            {error}
          </p>
        )}

        <section className="stats" aria-label="Summary">
          {stats.map(([k, v]) => (
            <div className="stat" key={k}>
              <small>{k}</small>
              <b>{loading ? "…" : v}</b>
            </div>
          ))}
        </section>

        {upcoming.length > 0 && (
          <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <h2 style={{ fontSize: 20 }}>Upcoming calls</h2>
            <div className="meet-list">
              {upcoming.slice(0, 6).map((l) => (
                <div className="meet-item" key={l.id}>
                  <b>{l.meetingLabel || fmtDate(l.meetingStart)}</b>
                  <span>
                    {l.name}
                    {l.company ? ` · ${l.company}` : ""} · {l.interest}
                  </span>
                  <a href={`https://wa.me/${l.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp {l.phone}
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="toolbar">
            <label className="sr-only" htmlFor="q">Search leads</label>
            <input id="q" type="search" placeholder="Search name, phone, company, message…" value={q} onChange={(e) => setQ(e.target.value)} />
            <label className="sr-only" htmlFor="fs">Status</label>
            <select id="fs" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All</option>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="fsrc">Source</label>
            <select id="fsrc" value={source} onChange={(e) => setSource(e.target.value)}>
              <option>All</option>
              <option>Chatbot</option>
              <option>Contact form</option>
              <option>Lens page</option>
            </select>
            <span style={{ color: "var(--ink-2)", fontWeight: 600 }}>{filtered.length} shown</span>
          </div>

          <div className="lead-table">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Received</th>
                  <th>Lead</th>
                  <th>Contact</th>
                  <th>Interest</th>
                  <th>Call</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} style={{ padding: 28, textAlign: "center", color: "var(--ink-2)" }}>
                      {leads.length ? "No leads match these filters." : "No leads yet. They appear here as soon as someone uses the chatbot or a form."}
                    </td>
                  </tr>
                )}
                {filtered.map((l) => (
                  <tr key={l.id}>
                    <td>{fmtDate(l.createdAt)}</td>
                    <td>
                      <b>{l.name}</b>
                      {l.company && <div style={{ color: "var(--ink-2)" }}>{l.company}</div>}
                      <div style={{ color: "var(--muted)", fontSize: 12 }}>
                        {l.source} · {l.lang === "hi" ? "Hindi" : "English"}
                      </div>
                    </td>
                    <td>
                      <a href={`https://wa.me/${l.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`} target="_blank" rel="noopener noreferrer">
                        {l.phone}
                      </a>
                      {l.email && (
                        <div>
                          <a href={`mailto:${l.email}`}>{l.email}</a>
                        </div>
                      )}
                    </td>
                    <td>{l.interest}</td>
                    <td>{l.meetingLabel || "-"}</td>
                    <td style={{ maxWidth: 280 }}>{l.message || "-"}</td>
                    <td>
                      <label className="sr-only" htmlFor={`st-${l.id}`}>Status for {l.name}</label>
                      <select id={`st-${l.id}`} value={l.status} onChange={(e) => update(l.id, { status: e.target.value as Lead["status"] })}>
                        {STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <label className="sr-only" htmlFor={`nt-${l.id}`}>Notes for {l.name}</label>
                      <textarea
                        id={`nt-${l.id}`}
                        defaultValue={l.notes}
                        onBlur={(e) => e.target.value !== l.notes && update(l.id, { notes: e.target.value })}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
