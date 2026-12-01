import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form,setForm]=useState({email:"",password:""}); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  const {login}=useAuth(); const navigate=useNavigate();
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  async function submit(e){e.preventDefault();setBusy(true);setError("");try{const {data}=await api.post("/auth/login",form);login(data);navigate("/dashboard");}catch(err){setError(err.response?.data?.message||"Login failed");}finally{setBusy(false);}}
  return <AuthPanel title="Welcome back" subtitle="Your next favourite book is waiting."><form onSubmit={submit} className="form">
    <Field label="Email address" name="email" type="email" value={form.email} onChange={update}/><Field label="Password" name="password" type="password" value={form.password} onChange={update}/>
    {error&&<div className="notice error">{error}</div>}<button className="primary-button full" disabled={busy}>{busy?"Signing in…":"Log in"}</button>
    <p className="form-bottom">New to the shelf? <Link to="/register">Create an account</Link></p>
  </form></AuthPanel>;
}
export function AuthPanel({title,subtitle,children}){return <section className="auth-layout"><div className="auth-side"><div className="auth-quote">“A book is a gift you can open again and again.”</div><p>Pass a story forward.</p></div><div className="auth-card"><p className="eyebrow">BOOKSWAP COMMUNITY</p><h1>{title}</h1><p className="muted">{subtitle}</p>{children}</div></section>}
export function Field({label,name,type="text",value,onChange,required=true}){return <label className="field"><span>{label}</span><input name={name} type={type} value={value} onChange={onChange} required={required}/></label>}
