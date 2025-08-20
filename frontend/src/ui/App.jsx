import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";

export default function App() {
  const nav = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  function logout() {
    localStorage.clear();
    nav("/");
  }

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1000, margin: "0 auto", padding: 16 }}>
      <header style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/">Login</Link>
          <Link to="/signup">Signup</Link>
          <Link to="/stores">Stores</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/owner">Owner</Link>
        </nav>
        <div>
          {token ? (<button onClick={logout}>Logout</button>) : null}
        </div>
      </header>
      <main style={{ marginTop: 24 }}>
        <Outlet />
      </main>
      <footer style={{ marginTop: 24, fontSize: 12, opacity: 0.7 }}>Store Ratings – demo UI</footer>
    </div>
  );
}
