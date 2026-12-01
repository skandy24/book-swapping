import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, X, BookOpen } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard(){
 const {user}=useAuth();const [data,setData]=useState({sent:[],received:[]});const [books,setBooks]=useState([]);const [notice,setNotice]=useState("");
 async function load(){try{const [r,b]=await Promise.all([api.get("/requests/mine"),api.get("/books")]);setData(r.data);setBooks(b.data.books.filter(x=>x.owner?._id===user.id));}catch{setNotice("Could not load dashboard. Check the backend connection.");}}
 useEffect(()=>{load();},[]);
 async function respond(id,status){try{await api.patch(`/requests/${id}`,{status});setNotice(`Request ${status}.`);load();}catch(e){setNotice(e.response?.data?.message||"Could not update request.");}}
 async function remove(id){if(!confirm("Delete this book listing?"))return;try{await api.delete(`/books/${id}`);load();}catch{setNotice("Could not delete listing.");}}
 return <section className="dashboard"><div className="dashboard-heading"><div><p className="eyebrow">YOUR READING CORNER</p><h1>Hello, {user?.name?.split(" ")[0]}.</h1><p className="muted">Keep track of your books and swap requests.</p></div><Link to="/add" className="primary-button">+ List a book</Link></div>
 {notice&&<div className="notice">{notice}</div>}
 <div className="dashboard-stats"><div><span>My listings</span><strong>{books.length}</strong></div><div><span>Incoming requests</span><strong>{data.received.length}</strong></div><div><span>Requests sent</span><strong>{data.sent.length}</strong></div></div>
 <div className="dashboard-columns"><section className="dashboard-panel"><div className="panel-heading"><h2>My books</h2><Link to="/add">Add new <ArrowUpRight size={15}/></Link></div>{books.length?books.map(b=><div className="dashboard-book" key={b._id}><div className="mini-cover"><BookOpen size={20}/></div><div className="dashboard-book-info"><strong>{b.title}</strong><span>{b.author} · {b.available?"Available":"Swapped"}</span></div><button className="small-danger" onClick={()=>remove(b._id)}>Remove</button></div>):<p className="muted">You haven't listed a book yet.</p>}</section>
 <section className="dashboard-panel"><h2>Incoming requests</h2>{data.received.length?data.received.map(r=><div className="request-item" key={r._id}><strong>{r.book?.title||"Book"}</strong><p>From {r.requester?.name||"reader"}</p>{r.message&&<p className="request-message">“{r.message}”</p>}<span className={`status-pill ${r.status}`}>{r.status}</span>{r.status==="pending"&&<div className="request-actions"><button onClick={()=>respond(r._id,"accepted")}><Check size={14}/> Accept</button><button onClick={()=>respond(r._id,"declined")}><X size={14}/> Decline</button></div>}</div>):<p className="muted">No requests yet. Your books may find their next reader soon.</p>}</section></div>
 <section className="dashboard-panel sent-panel"><h2>Requests I've sent</h2>{data.sent.length?data.sent.map(r=><div className="sent-item" key={r._id}><span>{r.book?.title||"Book"} <small>to {r.owner?.name||"owner"}</small></span><span className={`status-pill ${r.status}`}>{r.status}</span></div>):<p className="muted">You haven't requested a swap yet. <Link to="/">Explore books</Link></p>}</section>
 </section>;
}
