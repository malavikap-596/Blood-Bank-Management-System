"use client";

import { useEffect, useState } from "react";

type Inventory = {
  bloodGroup: string;
  units: number;
};

type Donation = {
  id: number;
  donationDate: string;
  units: number;
  donor: {
    name: string;
    bloodType: string;
  };
};

export default function ReportsPage() {
  const [totalDonors, setTotalDonors] = useState(0);
  const [totalDonations, setTotalDonations] = useState(0);
  const [totalUnits, setTotalUnits] = useState(0);

  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);

  
  useEffect(() => {
  async function fetchReports() {
    try {
      // Dashboard counts
      const dashboardRes = await fetch("/api/dashboard");
      const dashboardData = await dashboardRes.json();

      setTotalDonors(dashboardData.totalDonors);
      setTotalDonations(dashboardData.totalDonations);

      // Inventory
      const inventoryRes = await fetch("/api/inventory");
      const inventoryData = await inventoryRes.json();

      setInventory(inventoryData);

      const units = inventoryData.reduce(
        (sum: number, item: Inventory) => sum + Number(item.units),
        0
      );

      setTotalUnits(units);

      // Donation table
      const donationRes = await fetch("/api/donations");
      const donationData = await donationRes.json();

      setDonations(donationData);
    } catch (error) {
      console.error(error);
    }
  }

  fetchReports();
}, []);

  const generateReport = () => {
    window.print();
  };

  const cardStyle = {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    textAlign: "center" as const,
    color: "#111827",
  };

  const thStyle = {
    background: "#991b1b",
    color: "white",
    padding: "14px",
    textAlign: "left" as const,
  };

  const tdStyle = {
    padding: "14px",
    borderBottom: "1px solid #e5e7eb",
    color: "#111827",
  };

  return (
    <div
      style={{
        padding: "35px",
        color: "#111827",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "700",
          color: "#111827",
          marginBottom: "30px",
        }}
      >
        📊 Blood Bank Reports
      </h1>

      {/* Statistics */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3>Total Donors</h3>
          <h1>{totalDonors}</h1>
        </div>

        <div style={cardStyle}>
          <h3>Total Donations</h3>
          <h1>{totalDonations}</h1>
        </div>

        <div style={cardStyle}>
          <h3>Total Blood Units</h3>
          <h1>{totalUnits}</h1>
        </div>
      </div>

      {/* Report Actions */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          marginBottom: "30px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            color: "#111827",
            marginBottom: "15px",
          }}
        >
          Generate Report
        </h2>

        <button
          onClick={generateReport}
          style={{
            background: "#16a34a",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          🖨 Generate & Print Report
        </button>
      </div>

      {/* Inventory Summary */}

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          overflow: "hidden",
          marginBottom: "30px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            padding: "20px",
            color: "#111827",
          }}
        >
          🩸 Blood Inventory Summary
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            color: "#111827",
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>Blood Group</th>
              <th style={thStyle}>Available Units</th>
            </tr>
          </thead>

          <tbody>
            {inventory.length > 0 ? (
              inventory.map((item) => (
                <tr key={item.bloodGroup}>
                  <td style={tdStyle}>
                    {item.bloodGroup}
                  </td>
                  <td style={tdStyle}>
                    {item.units}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={2}
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "#111827",
                  }}
                >
                  No inventory data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Donation Summary */}

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            padding: "20px",
            color: "#111827",
          }}
        >
          📋 Donation Summary
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            color: "#111827",
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>Donor</th>
              <th style={thStyle}>Blood Group</th>
              <th style={thStyle}>Units</th>
              <th style={thStyle}>Donation Date</th>
            </tr>
          </thead>

          <tbody>
            {donations.length > 0 ? (
              donations.map((donation) => (
                <tr key={donation.id}>
                  <td style={tdStyle}>
                    {donation.donor?.name}
                  </td>

                  <td style={tdStyle}>
                    {donation.donor?.bloodType}
                  </td>

                  <td style={tdStyle}>
                    {donation.units}
                  </td>

                  <td style={tdStyle}>
                    {new Date(
                      donation.donationDate
                    ).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#111827",
                  }}
                >
                  No donations available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}