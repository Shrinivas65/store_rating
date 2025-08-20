import React, { useState } from "react";
import { api } from "../api";

export default function Signup() {
  const [name, setName] = useState("Normal User Account Default");
  const [email, setEmail] = useState("user2@example.com");
  const [address, setAddress] = useState("Some address");
  const [password, setPassword] = useState("User@123!");
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      const data = await api("/auth/signup", { method: "POST", auth: false, body: { name, email, address, password } });
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("role", "USER");
      setMsg("Signup successful! Go to Stores.");
    } catch (e) { setMsg(e.message); }
  }

  return (
    <form onSubmit={submit}>
      <h2>Signup (Normal User)</h2>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full Name (20–60 chars)" /><br/>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" /><br/>
      <input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Address (<=400 chars)" /><br/>
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (8–16, 1 uppercase & special)" type="password" /><br/>
      <button>Create</button>
      <p>{msg}</p>
    </form>
  );
}
