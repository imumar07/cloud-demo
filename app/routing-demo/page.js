import Link from "next/link";

export default function RoutingDemoPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>
        Routing demo
      </h1>
      <p style={{ marginBottom: "0.5rem", color: "#64748b", maxWidth: "28rem" }}>
        This page lives at <code>/routing-demo</code> — a second route to show
        file-based routing in the App Router.
      </p>
      <p style={{ marginBottom: "1.5rem", color: "#64748b", maxWidth: "28rem" }}>
        In <code>app/routing-demo/page.js</code>, this file maps to this URL.
      </p>
      <Link href="/">← Back to landing page</Link>
    </main>
  );
}
