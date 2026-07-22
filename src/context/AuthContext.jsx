import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Mengecek apakah user masih login saat aplikasi dibuka
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            setLoading(false);
            return;
        }

        const fetchUser = async () => {
            try {
                const response = await api.get("/me");
                setUser(response.data.user);
            } catch (error) {
                console.error("Gagal mengambil data user:", error);

                localStorage.removeItem("token");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    // LOGIN
    const login = async (email, password) => {
        const response = await api.post("/login", {
            email,
            password,
        });

        localStorage.setItem("token", response.data.token);

        setUser(response.data.user);

        return response.data;
    };

    // REGISTER
    // Tidak otomatis login
    const register = async (formData) => {
        const response = await api.post("/register", formData);

        return response.data;
    };

    // LOGOUT
    const logout = async () => {
        try {
            await api.post("/logout");
        } catch (error) {
            console.error("Logout:", error);
        }

        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}