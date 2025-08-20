import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";

export default function Login() {
  const [email, setEmail] = useState("user@example.com");
  const [password, setPassword] = useState("User@123!");
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const data = await api("/auth/login", { method: "POST", auth: false, body: { email, password } });
      const payload = JSON.parse(atob(data.accessToken.split('.')[1]));
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("role", payload.role);
      if (payload.role === "ADMIN") nav("/admin");
      else if (payload.role === "OWNER") nav("/owner");
      else nav("/stores");
    } catch (e) { setError(e.message); }
  }

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <div><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" /></div>
      <div><input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" /></div>
      <button>Login</button> <Link to="/signup">Create account</Link>
      {error && <p style={{color:"crimson"}}>{error}</p>}
      <p style={{marginTop:8, fontSize:12}}>Try: admin@example.com / Admin@123! or owner@example.com / Owner@123! or user@example.com / User@123!</p>
    </form>
  );
}
