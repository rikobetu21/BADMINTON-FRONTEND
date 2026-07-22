import { Link, useLocation, useNavigate } from "react-router-dom";

import {
    House,
    Users,
    MapPinned,
    BriefcaseBusiness,
    PlusCircle,
    LogOut,
    UserCircle2,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import "../styles/Navbar.css";

function Navbar() {

    const location = useLocation();

    const navigate = useNavigate();

    const { logout, user } = useAuth();

    const isActive = (path) => {
        return location.pathname === path
            ? "active-link"
            : "";
    };

    const handleLogout = async () => {

        const konfirmasi = window.confirm(
            "Yakin ingin logout?"
        );

        if (!konfirmasi) return;

        await logout();

        navigate("/login");

    };

    return (

        <nav className="navbar">

            <div className="navbar-left">

                <Link
                    to="/"
                    className={isActive("/")}
                >
                    <House size={18} />
                    Home
                </Link>

                <Link
                    to="/penyewa"
                    className={isActive("/penyewa")}
                >
                    <Users size={18} />
                    Penyewa
                </Link>

                <Link
                    to="/lapangan"
                    className={isActive("/lapangan")}
                >
                    <MapPinned size={18} />
                    Lapangan
                </Link>

                <Link
                    to="/fasilitas"
                    className={isActive("/fasilitas")}
                >
                    <BriefcaseBusiness size={18} />
                    Fasilitas
                </Link>

                <Link
                    to="/penyewa/tambah"
                    className={isActive("/penyewa/tambah")}
                >
                    <PlusCircle size={18} />
                    Tambah Penyewa
                </Link>

            </div>

            <div className="navbar-right">

                <div className="user-info">

                    <UserCircle2 size={24} />

                    <span>

                        {user?.name}

                    </span>

                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >

                    <LogOut size={18} />

                    Logout

                </button>

            </div>

        </nav>

    );

}

export default Navbar;