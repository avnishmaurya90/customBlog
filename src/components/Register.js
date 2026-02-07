import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const userRegister = async (e) => {
        e.preventDefault();

        const { name, email, password, confirmPassword } = form;
        if (!name || !email || !password || !confirmPassword) {
            alert("All fields are required");
            return;
        }
        if (password !== confirmPassword) {
            alert("Password do not match");
            return;
        }
        try {
            const success = await register(name, email, password);
             navigate('/login');
            if (!success) {
                alert("User already exists");
                return;
            }
        } catch (err) {
            setError(err.message)
        }

       
    }
    return (
        <div className="auth-wrapper">
            <form className="auth-card" onSubmit={userRegister}>

                <h2>Create Account</h2>
                {error && <p>{error}</p>}
                <div className="form-group">
                    <input className="input" type="text" placeholder="Full Name" name="name" onChange={handleChange} value={form.name} />
                </div>
                <div className="form-group">
                    <input className="input" type="email" placeholder="Email Address" name="email" onChange={handleChange} value={form.email} />
                </div>

                <div className="form-group">
                    <input className="input" type="password" placeholder="Password" name="password" onChange={handleChange} value={form.password} />
                </div>

                <div className="form-group">
                    <input className="input" type="password" placeholder="Confirm Password" name="confirmPassword" onChange={handleChange} value={form.confirmPassword} />
                </div>
                <button className="btn btn-primary">
                    Register
                </button>
                <p className="auth-text mt-2">
                    Already have an account?
                    <span className="link" onClick={() => navigate('/login')}> Login</span>
                </p>

            </form>
        </div>
    )
}