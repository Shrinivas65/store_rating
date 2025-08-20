import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Owner() {
  const [data, setData] = useState({ store: null, items: [], average: 0 });

  useEffect(() => { (async () => setData(await api("/ratings/owner/my-store")))(); }, []);

  return (
    <div>
      <h2>Owner Dashboard</h2>
      {data.store ? (<p><b>Store:</b> {data.store.name} | <b>Average:</b> {data.average}</p>) : <p>No store linked to this owner.</p>}
      <table border="1" cellPadding="6" style={{ width:"100%" }}>
        <thead><tr><th>User</th><th>Email</th><th>Rating</th></tr></thead>
        <tbody>
          {data.items.map(r => (<tr key={r.userId}><td>{r.name}</td><td>{r.email}</td><td>{r.value}</td></tr>))}
        </tbody>
      </table>
    </div>
  );
}
