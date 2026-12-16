"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mark, Wordmark } from "@/components/Logo";

export default function AdminLogin() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) router.replace("/admin");
    else setErr(data.error || "Login failed.");
  }

  return (
    <main className="wrap">
      <form className="login-box" onSubmit={submit}>
        <span className="brand">
          <Mark />
          <Wordmark />
        </span>
        <h1 style={{ fontSize: 26, letterSpacing: "-.02em" }}>Leads admin</h1>
        <div className="field">
          <label htmlFor="pw">Password</label>
          <input id="pw" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required />
        </div>
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <span className="err" role="alert" style={{ color: "#B42318", fontWeight: 600 }}>
          {err}
        </span>
      </form>
    </main>
  );
}
