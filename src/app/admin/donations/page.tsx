"use client";

import { useEffect, useState } from "react";

type Donor = {
  id: number;
  name: string;
  bloodType: string;
};

type Donation = {
  id: number;
  donorId: number;
  donationDate: string;
  units: number;
  donor: Donor;
};

export default function DonationsPage() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);

  const [donorId, setDonorId] = useState("");
  const [donationDate, setDonationDate] = useState("");
  const [units, setUnits] = useState("");

  async function loadDonations() {
    try {
      const res = await fetch("/api/donations");

      if (!res.ok) {
        throw new Error("Failed to load donations");
      }

      const data = await res.json();
      setDonations(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function loadDonors() {
    try {
      const res = await fetch("/api/donors");

      if (!res.ok) {
        throw new Error("Failed to load donors");
      }

      const data = await res.json();
      setDonors(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
  async function fetchData() {
    try {
      const donorsRes = await fetch("/api/donors");
      const donorsData = await donorsRes.json();

      console.log("DONORS:", donorsData);
      console.log("Is donors array?", Array.isArray(donorsData));

      setDonors(donorsData);

      const donationsRes = await fetch("/api/donations");
      const donationsData = await donationsRes.json();

      console.log("DONATIONS:", donationsData);
      console.log("Is donations array?", Array.isArray(donationsData));
      console.log("Length:", donationsData.length);

      console.log("Length:", donationsData.length);
setDonations(donationsData);
console.log("State about to be updated");
      console.log("After setDonations:", donationsData.length);
    } catch (error) {
      console.error(error);
    }
  }

  fetchData();
}, []);



  async function addDonation() {
    if (!donorId || !donationDate || !units) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          donorId: Number(donorId),
          donationDate,
          units: Number(units),
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to record donation");
      }

      setDonorId("");
      setDonationDate("");
      setUnits("");

      await loadDonations();
    } catch (error) {
      console.error(error);
      alert("Failed to record donation");
    }
  }

  const inputStyle = {
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    minWidth: "180px",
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
    color: "#374151",
  };
  console.log("Current donations state:", donations);
console.log("Current donations length:", donations.length);

  return (
    <div style={{ padding: "35px" }}>
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "700",
          color: "#111827",
          marginBottom: "30px",
        }}
      >
        🩸 Blood Donations
      </h1>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          marginBottom: "30px",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            color: "#111827",
          }}
        >
          Record New Donation
        </h2>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <select
            style={inputStyle}
            value={donorId}
            onChange={(e) => setDonorId(e.target.value)}
          >
            <option value="">Select Donor</option>

            {donors.map((donor) => (
              <option key={donor.id} value={donor.id}>
                {donor.name} ({donor.bloodType})
              </option>
            ))}
          </select>

          <input
            style={inputStyle}
            type="date"
            value={donationDate}
            onChange={(e) => setDonationDate(e.target.value)}
          />

          <input
            style={inputStyle}
            type="number"
            placeholder="Units"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
          />

          <button
            onClick={addDonation}
            style={{
              background: "#dc2626",
              color: "white",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            ➕ Record Donation
          </button>
        </div>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          overflow: "hidden",
           color: "#111827",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Donor</th>
              <th style={thStyle}>Blood Group</th>
              <th style={thStyle}>Donation Date</th>
              <th style={thStyle}>Units</th>
            </tr>
          </thead>

          <tbody>
            {donations.length > 0 ? (
              donations.map((donation) => (
                <tr key={donation.id}>
                  <td style={tdStyle}>{donation.id}</td>

                  <td style={tdStyle}>
                    {donation.donor?.name}
                  </td>

                  <td style={tdStyle}>
                    {donation.donor?.bloodType}
                  </td>

                  <td style={tdStyle}>
                    {new Date(
                      donation.donationDate
                    ).toLocaleDateString()}
                  </td>

                  <td style={tdStyle}>
                    {donation.units}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    color: "#6b7280",
                  }}
                >
                  No donations recorded
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}