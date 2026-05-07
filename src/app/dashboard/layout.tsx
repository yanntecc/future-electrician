import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <aside
        style={{
          width: 250,
          background: "#111",
          color: "white",
          padding: 20,
        }}
      >
        <h2>⚡ Future Electrician</h2>

        <nav style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 10 }}>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/dashboard/clients">Clients</Link>
          <Link href="/dashboard/projects">Projets</Link>
          <Link href="/dashboard/invoices">Factures</Link>
          <Link href="/dashboard/tasks">Tâches</Link>
        </nav>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: 30 }}>
        {children}
      </main>
    </div>
  );
}
