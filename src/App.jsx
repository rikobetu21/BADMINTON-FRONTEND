import { Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Header from "./components/Header";
import Navbar from "./components/Navbar";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import Home from "./pages/Home";
import Lapangan from "./pages/Lapangan";
import Penyewa from "./pages/Penyewa";
import Fasilitas from "./pages/Fasilitas";
import TambahPenyewa from "./pages/TambahPenyewa";
import DetailPenyewa from "./pages/DetailPenyewa";
import EditPenyewa from "./pages/EditPenyewa";

import "./styles/App.css";

function Layout({ children }) {
    return (
        <>
            <Header />
            <Navbar />
            {children}
        </>
    );
}

function App() {
    return (
        <AuthProvider>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Protected Routes */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Home />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/lapangan"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Lapangan />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/penyewa"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Penyewa />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/fasilitas"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Fasilitas />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/penyewa/tambah"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <TambahPenyewa />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/penyewa/:id"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <DetailPenyewa />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/penyewa/edit/:id"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <EditPenyewa />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                {/* Redirect jika route tidak ditemukan */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </AuthProvider>
    );
}

export default App;