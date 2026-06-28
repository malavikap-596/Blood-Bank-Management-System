"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Donation = {
  donationDate: string;
};

type Donor = {
  id: number;
  name: string;
  bloodType: string;
  phone: string;
  gender: string;
  donations: Donation[];
};

type DonationRecord = {
  id: number;
};

export default function AdminDashboard() {
  const [totalDonors, setTotalDonors] = useState(0);
  const [totalDonations, setTotalDonations] = useState(0);

  const [donors, setDonors] = useState<Donor[]>([]);
  const [recentDonors, setRecentDonors] = useState<Donor[]>([]);
  const [eligibleDonors, setEligibleDonors] = useState<Donor[]>([]);

  const [selectedBloodGroup, setSelectedBloodGroup] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

 useEffect(() => {
  async function fetchDashboard() {
    try {
      // ============================
      // Dashboard Counts
      // ============================
      const dashboardRes = await fetch("/api/dashboard");

      if (!dashboardRes.ok) {
        throw new Error("Failed to load dashboard");
      }

      const dashboard = await dashboardRes.json();

      setTotalDonors(dashboard.totalDonors);
      setTotalDonations(dashboard.totalDonations);

      // ============================
      // Load Donors
      // ============================
      const donorRes = await fetch("/api/donors");

      if (!donorRes.ok) {
        throw new Error("Failed to load donors");
      }

      const donorData: Donor[] = await donorRes.json();

      const donorsWithSortedDonations = donorData.map((donor) => ({
        ...donor,
        donations: [...(donor.donations || [])].sort(
          (a, b) =>
            new Date(b.donationDate).getTime() -
            new Date(a.donationDate).getTime()
        ),
      }));

      setDonors(donorsWithSortedDonations);

      // Recent Donors
      setRecentDonors(
        [...donorsWithSortedDonations]
          .sort((a, b) => b.id - a.id)
          .slice(0, 5)
      );
    } catch (error) {
      console.error(error);
    }
  }

  fetchDashboard();
}, []);

  function getLastDonationDate(donor: Donor): string | null {
    if (!donor.donations || donor.donations.length === 0) {
      return null;
    }

    return donor.donations[0].donationDate;
  }

  function isEligible(
    donor: Donor,
    lastDonationDate: string | null,
    requiredDate: string
  ) {
    if (!requiredDate) return false;

    // If donor never donated before -> eligible
    if (!lastDonationDate) return true;

    const lastDate = new Date(lastDonationDate);
    const targetDate = new Date(requiredDate);

    const nextEligibleDate = new Date(lastDate);

    // Male -> 3 months gap
    // Female -> 4 months gap
    if (donor.gender.toLowerCase() === "male") {
      nextEligibleDate.setMonth(nextEligibleDate.getMonth() + 3);
    } else {
      nextEligibleDate.setMonth(nextEligibleDate.getMonth() + 4);
    }

    return targetDate >= nextEligibleDate;
  }

  function findEligibleDonors() {
    if (!selectedBloodGroup || !selectedDate) {
      alert("Please select blood group and date");
      return;
    }

    const eligible = donors.filter((donor) => {
      if (donor.bloodType !== selectedBloodGroup) {
        return false;
      }

      const lastDonation = getLastDonationDate(donor);
      return isEligible(donor, lastDonation, selectedDate);
    });

    setEligibleDonors(eligible);
  }

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  };

  // DARK INPUT STYLE (same like your old image 2)
  const inputStyle = {
    padding: "12px 14px",
    borderRadius: "10px",
    minWidth: "190px",
    border: "1px solid #4b5563",
    backgroundColor: "#3f3f46",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 500,
    outline: "none",
  } as const;

  const buttonStyle = {
    padding: "12px 20px",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600" as const,
  };

  const thStyle = {
    padding: "12px",
    color: "white",
    background: "#16a34a",
    textAlign: "left" as const,
  };

  const tdStyle = {
    padding: "12px",
    color: "#111827",
    borderBottom: "1px solid #e5e7eb",
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1
        style={{
          fontSize: "42px",
          color: "#111827",
          marginBottom: "20px",
          fontWeight: "700",
        }}
      >
        🩸 Blood Bank Dashboard
      </h1>

      {/* Dashboard Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3 style={{ color: "#111827", marginBottom: "10px" }}>
            Total Donors
          </h3>
          <h1 style={{ color: "#111827" }}>{totalDonors}</h1>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: "#111827", marginBottom: "10px" }}>
            Total Donations
          </h3>
          <h1 style={{ color: "#111827" }}>{totalDonations}</h1>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "30px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#111827", marginBottom: "15px" }}>
          Quick Actions
        </h2>

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "15px",
            flexWrap: "wrap",
          }}
        >
          <Link href="/admin/donors">
            <button
              style={{
                ...buttonStyle,
                background: "#dc2626",
              }}
            >
              ➕ Add Donor
            </button>
          </Link>

          <Link href="/admin/donations">
            <button
              style={{
                ...buttonStyle,
                background: "#2563eb",
              }}
            >
              🩸 Donations
            </button>
          </Link>

          <Link href="/admin/inventory">
            <button
              style={{
                ...buttonStyle,
                background: "#7c3aed",
              }}
            >
              📦 Inventory
            </button>
          </Link>

          <Link href="/admin/reports">
            <button
              style={{
                ...buttonStyle,
                background: "#16a34a",
              }}
            >
              📊 Reports
            </button>
          </Link>
        </div>
      </div>

      {/* Eligible Donor Finder */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "30px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#111827", marginBottom: "15px" }}>
          🩸 Eligible Donor Finder
        </h2>

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "15px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <select
            value={selectedBloodGroup}
            onChange={(e) => setSelectedBloodGroup(e.target.value)}
            style={inputStyle}
          >
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={{
              ...inputStyle,
              cursor: "pointer",
            }}
          />

          {/* ONLY BUTTON COLOR CHANGED */}
          <button
            onClick={findEligibleDonors}
            style={{
              ...buttonStyle,
              background: "#16a34a",
              color: "#ffff",
              border: "1px solid #d1d5db",
            }}
          >
            Find Eligible Donors
          </button>
        </div>

        <table
          style={{
            width: "100%",
            marginTop: "20px",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Gender</th>
              <th style={thStyle}>Blood Group</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Last Donated Date</th>
            </tr>
          </thead>

          <tbody>
            {eligibleDonors.length > 0 ? (
              eligibleDonors.map((donor) => {
                const lastDonation = getLastDonationDate(donor);

                return (
                  <tr key={donor.id}>
                    <td style={tdStyle}>{donor.name}</td>
                    <td style={tdStyle}>{donor.gender}</td>
                    <td style={tdStyle}>{donor.bloodType}</td>
                    <td style={tdStyle}>{donor.phone}</td>
                    <td style={tdStyle}>
                      {lastDonation
                        ? new Date(lastDonation).toLocaleDateString()
                        : "No previous donation"}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#111827",
                  }}
                >
                  No eligible donors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Recent Donors */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#111827", marginBottom: "15px" }}>
          Recent Donors
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  padding: "12px",
                  background: "#b91c1c",
                  color: "white",
                  textAlign: "left",
                }}
              >
                ID
              </th>
              <th
                style={{
                  padding: "12px",
                  background: "#b91c1c",
                  color: "white",
                  textAlign: "left",
                }}
              >
                Name
              </th>
              <th
                style={{
                  padding: "12px",
                  background: "#b91c1c",
                  color: "white",
                  textAlign: "left",
                }}
              >
                Blood Group
              </th>
            </tr>
          </thead>

          <tbody>
            {recentDonors.length > 0 ? (
              recentDonors.map((donor) => (
                <tr key={donor.id}>
                  <td
                    style={{
                      padding: "12px",
                      color: "#111827",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    {donor.id}
                  </td>
                  <td
                    style={{
                      padding: "12px",
                      color: "#111827",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    {donor.name}
                  </td>
                  <td
                    style={{
                      padding: "12px",
                      color: "#111827",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    {donor.bloodType}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#111827",
                  }}
                >
                  No recent donors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}