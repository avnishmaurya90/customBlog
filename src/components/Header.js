import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Header() {
    const { isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <header className="header">
            <div className="container header-inner">
                <h1 className="logo">Custom</h1>
                <nav className="nav">
                    <Link className="nav-link" to="/">Blogs</Link>
                    {!isLoggedIn &&
                        <Link className="nav-link" to="/login">Login</Link>
                    }
                    {isLoggedIn &&
                        <>
                            <Link className="nav-link" to="/create">Create</Link>
                            <Link className="nav-link" to="/dashboard">Dashboard</Link>
                            <button className="btn btn-outline" onClick={logout}>Logout</button>
                        </>
                    }

                </nav>
            </div>
        </header>
    )
}