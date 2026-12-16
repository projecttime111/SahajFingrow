import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: "70vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
      <p className="eyebrow">
        <span className="dot" />
        <span>404</span>
      </p>
      <h1 className="h2">This page doesn&apos;t exist.</h1>
      <Link className="btn btn-primary" href="/" style={{ alignSelf: "flex-start" }}>
        Go to the home page
      </Link>
    </main>
  );
}
