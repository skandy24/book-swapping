import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const initial={title:"",author:"",genre:"Fiction",condition:"Good",description:"",imageUrl:"",location:""};
export default function AddBook(){
 const [form,setForm]=useState(initial);const [error,setError]=useState("");const [busy,setBusy]=useState(false);const navigate=useNavigate();
 const update=e=>setForm({...form,[e.target.name]:e.target.value});
 async function submit(e){e.preventDefault();setBusy(true);setError("");try{const {data}=await api.post("/books",form);navigate(`/books/${data.book._id}`);}catch(err){setError(err.response?.data?.message||"Could not save book");}finally{setBusy(false);}}
 return <section className="form-page"><p className="eyebrow">SHARE A STORY</p><h1>List a book</h1><p className="muted">Give a finished read a new home.</p><form className="form listing-form" onSubmit={submit}>
 <div className="form-row"><Field label="Book title" name="title" value={form.title} onChange={update}/><Field label="Author" name="author" value={form.author} onChange={update}/></div>
 <div className="form-row"><label className="field"><span>Genre</span><select name="genre" value={form.genre} onChange={update}>{["Fiction","Fantasy","Mystery","Romance","Science","Technology","Biography","Self-help","Other"].map(g=><option key={g}>{g}</option>)}</select></label><label className="field"><span>Condition</span><select name="condition" value={form.condition} onChange={update}>{["Like New","Good","Fair"].map(g=><option key={g}>{g}</option>)}</select></label></div>
 <Field label="Image URL (optional)" name="imageUrl" value={form.imageUrl} onChange={update} required={false}/><Field label="Location / city" name="location" value={form.location} onChange={update} required={false}/>
 <label className="field"><span>Description</span><textarea name="description" value={form.description} onChange={update} rows="4" placeholder="Tell readers a little about this book…" /></label>
 {error&&<div className="notice error">{error}</div>}<button className="primary-button" disabled={busy}>{busy?"Publishing…":"Publish listing"}</button>
 </form></section>;
}
function Field({label,name,value,onChange,required=true}){return <label className="field"><span>{label}</span><input name={name} value={value} onChange={onChange} required={required}/></label>}
