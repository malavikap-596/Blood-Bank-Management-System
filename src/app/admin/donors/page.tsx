"use client";

import { useEffect, useState } from "react";

type Donor = {
  id: number;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  phone: string;
  address: string;
};

export default function DonorsPage() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadDonors() {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/donors", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to load donors");
      }

      const data = await res.json();
      setDonors(data);
    } catch (err) {
      console.error("Error loading donors:", err);
      setError("Failed to load donors");
      setDonors([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  const fetchDonors = async () => {
    await loadDonors();
  };

  fetchDonors();
}, []);

  function clearForm() {
    setName("");
    setAge("");
    setGender("");
    setBloodType("");
    setPhone("");
    setAddress("");
    setEditingId(null);
  }

  async function handleSubmit() {
    if (
      !name ||
      !age ||
      !gender ||
      !bloodType ||
      !phone ||
      !address
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editingId !== null) {
        const res = await fetch("/api/donors", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: editingId,
            name,
            age,
            gender,
            bloodType,
            phone,
            address,
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to update donor");
        }

        alert("Donor updated successfully");
      } else {
        const res = await fetch("/api/donors", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            age,
            gender,
            bloodType,
            phone,
            address,
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to add donor");
        }

        alert("Donor added successfully");
      }

      clearForm();
      await loadDonors();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  }

  async function deleteDonor(id: number) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this donor?"
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/donors", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (!res.ok) {
        throw new Error("Failed to delete donor");
      }

      alert("Donor deleted successfully");
      await loadDonors();
    } catch (err) {
      console.error(err);
      alert("Failed to delete donor");
    }
  }

  function editDonor(donor: Donor) {
    setEditingId(donor.id);
    setName(donor.name);
    setAge(String(donor.age));
    setGender(donor.gender);
    setBloodType(donor.bloodType);
    setPhone(donor.phone);
    setAddress(donor.address);
  }

  const inputStyle = {
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  fontSize: "15px",
  minWidth: "180px",
  background: "white",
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
    <div style={{ padding: "35px" }}>
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "700",
          color: "#111827",
          marginBottom: "30px",
        }}
      >
        🩸 Donor Management
      </h1>

      {/* Form Card */}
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
          {editingId ? "Edit Donor" : "Add New Donor"}
        </h2>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <input
            style={inputStyle}
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            style={inputStyle}
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <select
            style={inputStyle}
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select
            style={inputStyle}
            value={bloodType}
            onChange={(e) => setBloodType(e.target.value)}
          >
            <option value="">Blood Group</option>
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
            style={inputStyle}
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            style={inputStyle}
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button
            onClick={handleSubmit}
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
            {editingId ? "Update Donor" : "➕ Add Donor"}
          </button>

          {editingId && (
            <button
              onClick={clearForm}
              style={{
                background: "#6b7280",
                color: "black",
                border: "none",
                padding: "12px 24px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Donor Table */}
      <div
        style={{
          background: "white",
          borderRadius: "15px",
          overflow: "hidden",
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
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Age</th>
              <th style={thStyle}>Gender</th>
              <th style={thStyle}>Blood Group</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Address</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={8}
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    color: "#111827",
                  }}
                >
                  Loading donors...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td
                  colSpan={8}
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    color: "red",
                  }}
                >
                  {error}
                </td>
              </tr>
            ) : donors.length > 0 ? (
              donors.map((donor) => (
                <tr key={donor.id}>
                  <td style={tdStyle}>{donor.id}</td>
                  <td style={tdStyle}>{donor.name}</td>
                  <td style={tdStyle}>{donor.age}</td>
                  <td style={tdStyle}>{donor.gender}</td>
                  <td style={tdStyle}>{donor.bloodType}</td>
                  <td style={tdStyle}>{donor.phone}</td>
                  <td style={tdStyle}>{donor.address}</td>
                  <td style={tdStyle}>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                      }}
                    >
                      <button
                        onClick={() => editDonor(donor)}
                        style={{
                          background: "#2563eb",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        ✏ Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteDonor(donor.id)
                        }
                        style={{
                          background: "#dc2626",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    color: "#6b7280",
                  }}
                >
                  No donors available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}