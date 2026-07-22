import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    // Menunggu proses pengecekan token
    if (loading) {
        return <h2>Loading...</h2>;
    }

    // Jika belum login, arahkan ke halaman login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Jika sudah login, tampilkan halaman
    return children;
}