import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, Trophy } from "lucide-react";
import { useAuth } from "../context/AuthContext";

import "../styles/Auth.css";

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            await login(email, password);

            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Email atau password salah."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <div className="auth-logo">
                    <Trophy size={55} />
                </div>

                <h1>Badminton Court</h1>

                <p className="subtitle">
                    Management System
                </p>

                <h2>Welcome Back 👋</h2>

                <p className="description">
                    Silakan login untuk mengakses sistem penyewaan lapangan badminton.
                </p>

                {error && (
                    <div className="error-box">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="input-group">

                        <Mail size={18} />

                        <input
                            type="email"
                            placeholder="Masukkan Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <Lock size={18} />

                        <input
                            type="password"
                            placeholder="Masukkan Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >
                        <LogIn size={18} />

                        {loading ? "Loading..." : "Login"}
                    </button>

                </form>

                <p className="switch-auth">

                    Belum punya akun?

                    <Link to="/register">
                        Register
                    </Link>

                </p>

            </div>

        </div>
    );
}