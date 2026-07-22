import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

import {
    User,
    Phone,
    CalendarDays,
    MapPinned,
    CircleCheckBig,
    BriefcaseBusiness
} from "lucide-react";

import "../styles/Detail.css";

function DetailPenyewa() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [penyewa, setPenyewa] = useState(null);

    useEffect(() => {

        api
            .get(`/penyewa/${id}`)
            .then((response) => {

                setPenyewa(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }, [id]);

    if (!penyewa) {

        return <h2 className="loading">Loading...</h2>;

    }

    function statusBadge(status) {

        switch (status) {

            case "Menunggu":
                return <span className="badge waiting"><span className="dot"></span>Menunggu</span>;

            case "Dikonfirmasi":
                return <span className="badge confirmed"><span className="dot"></span>Dikonfirmasi</span>;

            case "Selesai":
                return <span className="badge finished"><span className="dot"></span>Selesai</span>;

            default:
                return status;

        }

    }

    return (

        <div className="detail-container">

            <div className="detail-card">

                <h1>Detail Penyewa</h1>

                <div className="detail-item">

                    <User size={20} />

                    <div>

                        <label>Nama Penyewa</label>

                        <p>{penyewa.nama}</p>

                    </div>

                </div>

                <div className="detail-item">

                    <Phone size={20} />

                    <div>

                        <label>No HP</label>

                        <p>{penyewa.no_hp}</p>

                    </div>

                </div>

                <div className="detail-item">

                    <CalendarDays size={20} />

                    <div>

                        <label>Tanggal Sewa</label>

                        <p>{penyewa.tanggal_sewa}</p>

                    </div>

                </div>

                <div className="detail-item">

                    <MapPinned size={20} />

                    <div>

                        <label>Lapangan</label>

                        <p>{penyewa.lapangan.nama_lapangan}</p>

                    </div>

                </div>

                <div className="detail-item">

                    <CircleCheckBig size={20} />

                    <div>

                        <label>Status</label>

                        <div>

                            {statusBadge(penyewa.status)}

                        </div>

                    </div>

                </div>

                <hr />

                <h2>

                    <BriefcaseBusiness size={22} />

                    Fasilitas

                </h2>

                {

                    penyewa.fasilitas.length > 0 ?

                        penyewa.fasilitas.map((item) => (

                            <div
                                className="facility-item"
                                key={item.id}
                            >

                                ✔ {item.nama_fasilitas}

                            </div>

                        ))

                        :

                        <p className="empty">

                            Belum ada fasilitas.

                        </p>

                }

                <button
                    className="back-btn"
                    onClick={() => navigate(-1)}
                >

                    ← Kembali

                </button>

            </div>

        </div>

    );

}

export default DetailPenyewa;