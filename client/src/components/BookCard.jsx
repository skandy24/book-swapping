import { Link } from "react-router-dom";
import { MapPin, UserRound } from "lucide-react";

export default function BookCard({ book }) {
  return <article className="book-card">
    <Link to={`/books/${book._id}`} className="book-cover">
      {book.imageUrl ? <img src={book.imageUrl} alt={book.title} /> : <div className="cover-placeholder"><span>BOOK</span><BookTitle title={book.title}/></div>}
      <span className="condition">{book.condition}</span>
    </Link>
    <div className="book-info">
      <p className="genre">{book.genre || "Other"}</p>
      <Link to={`/books/${book._id}`} className="book-title">{book.title}</Link>
      <p className="author">by {book.author}</p>
      <div className="book-meta"><span><UserRound size={14}/>{book.owner?.name || "Community member"}</span><span><MapPin size={14}/>{book.location || book.owner?.location || "Location not set"}</span></div>
    </div>
  </article>;
}
function BookTitle({ title }) { return <strong>{title}</strong>; }
