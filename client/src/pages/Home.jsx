import { useEffect, useState } from "react";
import { Search, ArrowRight, BookOpen, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api";
import BookCard from "../components/BookCard";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function loadBooks() {
    setLoading(true); setError("");
    try {
      const { data } = await api.get("/books", { params: { search, genre } });
      setBooks(data.books);
    } catch { setError("Unable to connect to the API. Check that the backend and MongoDB are running."); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadBooks(); }, [search, genre]);
  return <div>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><Leaf size={15}/> READ. SHARE. REPEAT.</p>
        <h1>Every book deserves<br/><em>another story.</em></h1>
        <p className="hero-description">Swap the books you’ve finished for stories you haven’t discovered yet. A community of readers, sharing one book at a time.</p>
        <a href="#browse" className="primary-button">Find your next read <ArrowRight size={17}/></a>
        <div className="hero-note"><BookOpen size={16}/> Good books travel further together.</div>
      </div>
      <div className="hero-art"><div className="sun"></div><div className="book-stack"><div className="stack-book book-one">THE<br/>WILD<br/>GARDEN</div><div className="stack-book book-two">A LITTLE<br/>MORE<br/>MAGIC</div><div className="stack-book book-three">THE ART<br/>OF SLOW<br/>LIVING</div></div><div className="plant">✳</div></div>
    </section>
    <section id="browse" className="browse-section">
      <div className="section-heading"><div><p className="eyebrow">THE COMMUNITY SHELF</p><h2>Find a book to love</h2></div><span className="count">{books.length} books available</span></div>
      <div className="filters">
        <label className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search title, author or genre…"/></label>
        <select value={genre} onChange={e=>setGenre(e.target.value)}><option value="">All genres</option>{["Fiction","Fantasy","Mystery","Romance","Science","Technology","Biography","Self-help","Other"].map(g=><option key={g}>{g}</option>)}</select>
      </div>
      {loading ? <div className="loading">Finding books…</div> : error ? <div className="notice error">{error}</div> : books.length ? <div className="book-grid">{books.map(book=><BookCard key={book._id} book={book}/>)}</div> : <div className="empty-state"><BookOpen size={34}/><h3>No books found just yet</h3><p>Try another search, or be the first to add a book to the shelf.</p><Link to="/add" className="text-link">List a book <ArrowRight size={15}/></Link></div>}
    </section>
  </div>;
}
