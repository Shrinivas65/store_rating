import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Stores() {
  const [q, setQ] = useState("");
  const [data, setData] = useState({ items: [], total: 0 });
  const [page, setPage] = useState(1);

  async function load() {
    const res = await api(`/stores?q=${encodeURIComponent(q)}&page=${page}&pageSize=10`);
    setData(res);
  }

  useEffect(() => { load(); }, [page]);

  async function rate(id, value) {
    await api("/ratings", { method: "POST", body: { storeId: id, value } });
    load();
  }

  return (
    <div>
      <h2>Stores</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name/address" />
        <button onClick={() => { setPage(1); load(); }}>Search</button>
      </div>
      <table border="1" cellPadding="6" style={{ marginTop: 12, width: "100%" }}>
        <thead>
          <tr><th>Name</th><th>Address</th><th>Overall</th><th>Your Rating</th><th>Action</th></tr>
        </thead>
        <tbody>
          {data.items.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>{s.overallRating}</td>
              <td>{s.userRating ?? "-"}</td>
              <td>
                {[1,2,3,4,5].map(v => (
                  <button key={v} onClick={() => rate(s.id, v)} style={{ marginRight: 4 }}>{v}</button>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 8 }}>
        <button onClick={() => setPage(p=>Math.max(1,p-1))}>Prev</button>
        <span style={{ margin: "0 8px" }}>Page {page}</span>
        <button onClick={() => setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  );
}
