import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, UserRound } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function BookDetails(){
 const {id}=useParams();const [book,setBook]=useState(null);const [error,setError]=useState("");const [message,setMessage]=useState("");const [notice,setNotice]=useState("");const {user}=useAuth();const navigate=useNavigate();
 useEffect(()=>{api.get(`/books/${id}`).then(({data})=>setBook(data.book)).catch(()=>setError("This book could not be found."));},[id]);
 async function request(){if(!user)return navigate("/login");try{await api.post("/requests",{bookId:id,message});setNotice("Swap request sent! The owner can respond from their dashboard.");}catch(e){setNotice(e.response?.data?.message||"Could not send request.");}}
 if(error)return <div className="empty-state">{error}<Link to="/">Back to books</Link></div>;if(!book)return <div className="loading">Loading book…</div>;
 const own= user && book.owner?._id===user.id;
 return <section className="detail-page"><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to shelf</Link><div className="detail-grid">
  <div className="detail-cover">{book.imageUrl?<img src={book.imageUrl} alt={book.title}/>:<div className="cover-placeholder large"><span>BOOK</span><strong>{book.title}</strong></div>}</div>
  <div className="detail-content"><p className="eyebrow">{book.genre||"Other"} · {book.condition}</p><h1>{book.title}</h1><p className="detail-author">by {book.author}</p><p className="detail-description">{book.description||"The owner hasn't added a description yet."}</p>
  <div className="owner-box"><span className="owner-avatar">{book.owner?.name?.[0]?.toUpperCase()||"R"}</span><div><strong>{book.owner?.name}</strong><span><MapPin size={14}/>{book.location||book.owner?.location||"Location not set"}</span></div></div>
  {notice&&<div className="notice">{notice}</div>}
  {!own&&book.available&&<div className="request-box"><label className="field"><span>Message to the owner (optional)</span><textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Hi! I'd love to swap this book…"/></label><button className="primary-button" onClick={request}>Request a swap</button></div>}
  {own&&<Link to="/dashboard" className="primary-button">Manage your listing</Link>}
  {!book.available&&<span className="status-pill">Currently swapped</span>}
 </div></div></section>;
}
