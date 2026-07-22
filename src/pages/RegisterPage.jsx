import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    User,
    Mail,
    Lock,
    UserPlus,
    Trophy,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import "../styles/Auth.css";

export default function RegisterPage() {

    const { register } = useAuth();

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setError("");

        try {

            await register(form);

            alert("Registrasi berhasil.\nSilakan login menggunakan akun yang baru dibuat.");

            navigate("/login");

        } catch (err) {

            if (err.response?.data?.errors) {

                const errors = Object.values(
                    err.response.data.errors
                )
                    .flat()
                    .join("\n");

                setError(errors);

            } else {

                setError(
                    err.response?.data?.message ||
                    "Registrasi gagal."
                );

            }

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

                <h2>Create Account ✨</h2>

                <p className="description">

                    Buat akun baru untuk mulai menggunakan sistem.

                </p>

                {error && (

                    <div className="error-box">

                        {error}

                    </div>

                )}

                <form onSubmit={handleSubmit}>

                    <div className="input-group">

                        <User size={18} />

                        <input
                            type="text"
                            name="name"
                            placeholder="Nama Lengkap"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <Mail size={18} />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <Lock size={18} />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <Lock size={18} />

                        <input
                            type="password"
                            name="password_confirmation"
                            placeholder="Konfirmasi Password"
                            value={form.password_confirmation}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >

                        <UserPlus size={18} />

                        {loading
                            ? "Loading..."
                            : "Register"}

                    </button>

                </form>

                <p className="switch-auth">

                    Sudah punya akun?

                    <Link to="/login">

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}