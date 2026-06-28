"use client";

import { useEffect, useState } from "react";

type InventoryItem = {
  bloodGroup: string;
  units: number;
};

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await fetch("/api/inventory");

        if (!res.ok) {
          throw new Error("Failed to load inventory");
        }

        const data: InventoryItem[] = await res.json();

        console.log("Inventory Data:", data);
        console.log("Is Array:", Array.isArray(data));
        console.log("Length:", data.length);

        setInventory(data);
      } catch (error) {
        console.error("Inventory Error:", error);
      }
    };

    fetchInventory();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1
        style={{
          fontSize: "50px",
          fontWeight: "bold",
          color: "#111827",
          marginBottom: "30px",
        }}
      >
        🩸 Blood Inventory
      </h1>

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          padding: "25px",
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
            <tr
              style={{
                background: "#991b1b",
                color: "white",
              }}
            >
              <th style={{ padding: "15px" }}>
                Blood Group
              </th>

              <th style={{ padding: "15px" }}>
                Available Units
              </th>
            </tr>
          </thead>

          <tbody>
            {inventory.length > 0 ? (
              inventory.map((item, index) => (
                <tr key={index}>
                  <td
                    style={{
                      padding: "14px",
                      borderBottom: "1px solid #e5e7eb",
                      color: "#111827",
                    }}
                  >
                    {item.bloodGroup}
                  </td>

                  <td
                    style={{
                      padding: "14px",
                      borderBottom: "1px solid #e5e7eb",
                      color: "#111827",
                    }}
                  >
                    {item.units}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={2}
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#6b7280",
                  }}
                >
                  No inventory data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}