import Link from "next/link";

export default function LandingPage() {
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
        This is the landing page
      </h1>
      <p style={{ marginBottom: "1.5rem", color: "#64748b", maxWidth: "28rem" }}>
        Home route (<code>/</code>). Open the other page to see App Router
        navigation.
      </p>
      <Link href="/routing-demo">Go to routing demo →</Link>
    </main>
  );
}
