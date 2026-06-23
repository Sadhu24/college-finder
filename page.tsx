"use client";

import { useState } from "react";

type College = {
  id: number;
  name: string;
  location: string;
  fees: string;
  rating: number;
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<College | null>(null);
  const [compare, setCompare] = useState<College[]>([]);

  const colleges: College[] = [
    { id: 1, name: "IIT Hyderabad", location: "Hyderabad", fees: "₹2.4L", rating: 4.8 },
    { id: 2, name: "IIT Bombay", location: "Mumbai", fees: "₹2.5L", rating: 4.9 },
    { id: 3, name: "NIT Warangal", location: "Warangal", fees: "₹1.6L", rating: 4.5 },
  ];

  const filtered = colleges.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const addCompare = (c: College) => {
    if (!compare.find(x => x.id === c.id)) {
      setCompare([...compare, c]);
    }
  };

  const removeCompare = (id: number) => {
    setCompare(compare.filter(c => c.id !== id));
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>🎓 College Finder</h2>

      <input
        placeholder="Search college..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8, width: "250px", marginBottom: 20 }}
      />

      {/* COLLEGE LIST */}
      {filtered.map(c => (
        <div key={c.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          <h3>{c.name}</h3>
          <p>{c.location}</p>

          <button onClick={() => setSelected(c)}>View</button>
          <button onClick={() => addCompare(c)} style={{ marginLeft: 10 }}>
            Compare
          </button>
        </div>
      ))}

      {/* VIEW */}
      {selected && (
        <div style={{ marginTop: 20, border: "2px solid blue", padding: 10 }}>
          <h3>Details</h3>
          <p><b>Name:</b> {selected.name}</p>
          <p><b>Location:</b> {selected.location}</p>
          <p><b>Fees:</b> {selected.fees}</p>
          <p><b>Rating:</b> {selected.rating}</p>
        </div>
      )}

      {/* COMPARE */}
      {compare.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h3>⚖️ Compare Colleges</h3>

          {compare.map(c => (
            <div key={c.id} style={{ display: "flex", gap: 10, marginBottom: 5 }}>
              <span>{c.name} - ⭐{c.rating}</span>
              <button onClick={() => removeCompare(c.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}