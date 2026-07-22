import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Users,
    MapPinned,
    BriefcaseBusiness,
    PlusCircle,
} from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

import "../styles/Dashboard.css";

function Home() {

    const { user } = useAuth();

    const [jumlahPenyewa, setJumlahPenyewa] = useState(0);
    const [jumlahLapangan, setJumlahLapangan] = useState(0);
    const [jumlahFasilitas, setJumlahFasilitas] = useState(0);

    useEffect(() => {

        const loadData = async () => {

            try {

                const [
                    penyewa,
                    lapangan,
                    fasilitas
                ] = await Promise.all([
                    api.get("/penyewa"),
                    api.get("/lapangan"),
                    api.get("/fasilitas"),
                ]);

                setJumlahPenyewa(penyewa.data.length);
                setJumlahLapangan(lapangan.data.length);
                setJumlahFasilitas(fasilitas.data.length);

            } catch (error) {

                console.log(error);

            }

        };

        loadData();

    }, []);

    return (

        <div className="dashboard">

            <div className="hero">

                <h1>
                    👋 Selamat Datang, {user?.name}
                </h1>

                <p>

                    Selamat datang di

                    <strong>
                        {" "}Badminton Court Management System
                    </strong>

                    .

                    Kelola penyewa, lapangan, dan fasilitas badminton
                    dengan mudah, cepat, dan aman.

                </p>

            </div>

            <div className="stat-container">

                <div className="stat-card">

                    <Users size={45} />

                    <h2>{jumlahPenyewa}</h2>

                    <p>Total Penyewa</p>

                </div>

                <div className="stat-card">

                    <MapPinned size={45} />

                    <h2>{jumlahLapangan}</h2>

                    <p>Total Lapangan</p>

                </div>

                <div className="stat-card">

                    <BriefcaseBusiness size={45} />

                    <h2>{jumlahFasilitas}</h2>

                    <p>Total Fasilitas</p>

                </div>

            </div>

            <div className="menu-container">

                <Link
                    to="/penyewa"
                    className="menu-card"
                >

                    <Users size={55} />

                    <h3>Data Penyewa</h3>

                    <p>

                        Kelola seluruh data penyewa
                        badminton.

                    </p>

                </Link>

                <Link
                    to="/lapangan"
                    className="menu-card"
                >

                    <MapPinned size={55} />

                    <h3>Lapangan</h3>

                    <p>

                        Lihat seluruh data
                        lapangan badminton.

                    </p>

                </Link>

                <Link
                    to="/fasilitas"
                    className="menu-card"
                >

                    <BriefcaseBusiness size={55} />

                    <h3>Fasilitas</h3>

                    <p>

                        Kelola fasilitas
                        penyewaan badminton.

                    </p>

                </Link>

                <Link
                    to="/penyewa/tambah"
                    className="menu-card"
                >

                    <PlusCircle size={55} />

                    <h3>Tambah Penyewa</h3>

                    <p>

                        Tambahkan data penyewa
                        baru.

                    </p>

                </Link>

            </div>

        </div>

    );

}

export default Home;