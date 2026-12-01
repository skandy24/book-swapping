import { Link, NavLink } from "react-router-dom";
import { BookOpen, PlusCircle, LayoutDashboard, LogOut, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return <header className="navbar">
    <Link to="/" className="brand"><span className="brand-icon"><BookOpen size={20}/></span> book<span>swap</span></Link>
    <nav>
      <NavLink to="/">Explore</NavLink>
      {user && <NavLink to="/add"><PlusCircle size={16}/> List a book</NavLink>}
      {user && <NavLink to="/dashboard"><LayoutDashboard size={16}/> Dashboard</NavLink>}
      {user ? <button className="nav-button" onClick={logout}><LogOut size={16}/> Log out</button> : <Link className="login-link" to="/login"><LogIn size={16}/> Log in</Link>}
    </nav>
  </header>;
}
