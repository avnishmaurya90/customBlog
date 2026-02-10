import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        email: '',
        password: ''
    });
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const userLogin = async (e) => {
        e.preventDefault();
        const { email, password } = form;
        if (!email || !password) {
            alert("All fields are required");
            return;
        }
        try {
            const success = await login(email, password);
            navigate('/dashboard')
            if (!success) {
                alert("Invalid email and password!");
                return;
            }
        } catch (err) {
            setError("Invalid email or password")
        }

    }
    return (
        <div className="auth-wrapper">
            <form className="auth-card" onSubmit={userLogin}>
                <h2>Login</h2>
                {error && <p>{error}</p>}
                <input className="input" placeholder="Email" name="email" onChange={handleChange} value={form.email} />
                <input className="input" placeholder="Password" type="password" name="password" onChange={handleChange} value={form.password} />

                <button className="btn btn-primary">Login</button>
                <Link to="/forgot-password" className="link mt-2">
                    Forgot Password?
                </Link>
                <p className="auth-text mt-2">
                    Don’t have an account? <span className="link" onClick={() => navigate('/register')}>Register</span>
                </p>
                
            </form>
        </div>        
    )
}