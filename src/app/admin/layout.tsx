import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <aside
        style={{
          width: "250px",
          background: "#991b1b",
          color: "white",
          padding: "25px",
        }}
      >
        <h2>🩸 Blood Bank</h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginTop: "30px",
          }}
        >
          <Link href="/admin" style={{ color: "white" }}>
            Dashboard
          </Link>

          <Link href="/admin/donors" style={{ color: "white" }}>
            Donors
          </Link>

          <Link href="/admin/donations" style={{ color: "white" }}>
            Donations
          </Link>
          
          <Link href="/admin/inventory">
            Inventory
          </Link>

          <Link href="/admin/reports" style={{ color: "white" }}>
            Reports
          </Link>
        </div>
      </aside>

      <main
        style={{
          flex: 1,
          padding: "30px",
          background: "#f3f4f6",
        }}
      >
        {children}
      </main>
    </div>
  );
}