import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { AuthPanel, Field } from "./Login.jsx";

export default function Register() {
  const [form,setForm]=useState({name:"",email:"",password:"",location:""});const [error,setError]=useState("");const [busy,setBusy]=useState(false);
  const {login}=useAuth();const navigate=useNavigate();const update=e=>setForm({...form,[e.target.name]:e.target.value});
  async function submit(e){e.preventDefault();setBusy(true);setError("");try{const {data}=await api.post("/auth/register",form);login(data);navigate("/dashboard");}catch(err){setError(err.response?.data?.message||"Registration failed");}finally{setBusy(false);}}
  return <AuthPanel title="Join the community" subtitle="Create an account and start sharing stories."><form onSubmit={submit} className="form">
    <Field label="Your name" name="name" value={form.name} onChange={update}/><Field label="Email address" name="email" type="email" value={form.email} onChange={update}/><Field label="Password (at least 6 characters)" name="password" type="password" value={form.password} onChange={update}/><Field label="City / location (optional)" name="location" value={form.location} onChange={update} required={false}/>
    {error&&<div className="notice error">{error}</div>}<button className="primary-button full" disabled={busy}>{busy?"Creating account…":"Create account"}</button><p className="form-bottom">Already a member? <Link to="/login">Log in</Link></p>
  </form></AuthPanel>;
}
