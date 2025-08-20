import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Admin() {
  const [metrics, setMetrics] = useState({ totalUsers:0, totalStores:0, totalRatings:0 });
  const [q, setQ] = useState(""); const [role,setRole] = useState("");
  const [users, setUsers] = useState({ items: [], total:0 });
  const [stores, setStores] = useState({ items: [], total:0 });

  async function load() {
    setMetrics(await api("/admin/metrics"));
    setUsers(await api(`/admin/users?q=${encodeURIComponent(q)}&role=${role}`));
    setStores(await api(`/admin/stores?q=${encodeURIComponent(q)}`));
  }
  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{ display: "flex", gap: 16 }}>
        <Card title="Users" value={metrics.totalUsers} />
        <Card title="Stores" value={metrics.totalStores} />
        <Card title="Ratings" value={metrics.totalRatings} />
      </div>

      <h3 style={{ marginTop: 16 }}>Filter</h3>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name/email/address" />
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="">Any role</option>
          <option value="ADMIN">ADMIN</option>
          <option value="USER">USER</option>
          <option value="OWNER">OWNER</option>
        </select>
        <button onClick={load}>Apply</button>
      </div>

      <h3>Users</h3>
      <table border="1" cellPadding="6" style={{ width:"100%" }}>
        <thead><tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th></tr></thead>
        <tbody>
          {users.items.map(u => (<tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.address}</td><td>{u.role}</td></tr>))}
        </tbody>
      </table>

      <h3 style={{ marginTop: 16 }}>Stores</h3>
      <table border="1" cellPadding="6" style={{ width:"100%" }}>
        <thead><tr><th>Name</th><th>Email</th><th>Address</th><th>Rating</th></tr></thead>
        <tbody>
          {stores.items.map(s => (<tr key={s.id}><td>{s.name}</td><td>{s.email || "-"}</td><td>{s.address}</td><td>{Number(s.rating).toFixed(2)}</td></tr>))}
        </tbody>
      </table>
    </div>
  );
}

function Card({ title, value }) {
  return <div style={{ border:"1px solid #ddd", padding:12, borderRadius:8 }}><div style={{fontSize:12,opacity:0.7}}>{title}</div><div style={{fontSize:24,fontWeight:700}}>{value}</div></div>;
}
