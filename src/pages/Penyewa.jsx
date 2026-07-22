import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    Eye,
    Trash2,
    Pencil,
    Users,
} from "lucide-react";

import api from "../api/axios";

import "../styles/Table.css";

function Penyewa() {

    const [penyewa, setPenyewa] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("Semua");

    useEffect(() => {

        loadPenyewa();

    }, []);

    const loadPenyewa = async () => {

        try {

            const response = await api.get("/penyewa");

            setPenyewa(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        const konfirmasi = window.confirm(
            "Apakah Anda yakin ingin menghapus data penyewa ini?"
        );

        if (!konfirmasi) return;

        try {

            await api.delete(`/penyewa/${id}`);

            alert("Data berhasil dihapus.");

            setPenyewa((prev) =>
                prev.filter((item) => item.id !== id)
            );

        } catch (error) {

            console.log(error);

            alert("Gagal menghapus data.");

        }

    };

    function statusBadge(status) {

        switch (status) {

            case "Menunggu":
                return (
                    <span className="badge waiting">
                        <span className="dot"></span>
                        Menunggu
                    </span>
                );

            case "Dikonfirmasi":
                return (
                    <span className="badge confirmed">
                        <span className="dot"></span>
                        Dikonfirmasi
                    </span>
                );

            case "Selesai":
                return (
                    <span className="badge finished">
                        <span className="dot"></span>
                        Selesai
                    </span>
                );

            default:
                return <span>{status}</span>;
        }

    }

    const filteredPenyewa = penyewa.filter((item) => {

        const cocokNama = item.nama
            .toLowerCase()
            .includes(search.toLowerCase());

        const cocokStatus =
            filterStatus === "Semua"
                ? true
                : item.status === filterStatus;

        return cocokNama && cocokStatus;

    });

    return (

        <div className="table-page">

            <div className="page-header">

                <h1 className="page-title">

                    <Users size={32} />

                    Data Penyewa

                </h1>

                <p className="total-data">

                    Total Penyewa :
                    <strong> {filteredPenyewa.length}</strong>

                </p>

            </div>

            <div className="table-toolbar">

                <div className="toolbar-group">

                    <div className="search-box">

                        <Search size={20} />

                        <input
                            type="text"
                            placeholder="Cari nama penyewa..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <div className="filter-box">

                        <label>Status</label>

                        <select
                            value={filterStatus}
                            onChange={(e) =>
                                setFilterStatus(e.target.value)
                            }
                        >

                            <option value="Semua">Semua</option>
                            <option value="Menunggu">Menunggu</option>
                            <option value="Dikonfirmasi">Dikonfirmasi</option>
                            <option value="Selesai">Selesai</option>

                        </select>

                    </div>

                </div>

            </div>

            <div className="table-card">

                <table>

                    <thead>

                        <tr>

                            <th>No</th>

                            <th>Nama Penyewa</th>

                            <th>No HP</th>

                            <th>Lapangan</th>

                            <th>Status</th>

                            <th>Aksi</th>

                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan="6"
                                    style={{ textAlign: "center" }}
                                >

                                    Memuat data...

                                </td>

                            </tr>

                        ) : filteredPenyewa.length > 0 ? (

                            filteredPenyewa.map((item, index) => (

                                <tr key={item.id}>

                                    <td>{index + 1}</td>

                                    <td>{item.nama}</td>

                                    <td>{item.no_hp}</td>

                                    <td>

                                        {item.lapangan?.nama_lapangan ?? "-"}

                                    </td>

                                    <td>

                                        {statusBadge(item.status)}

                                    </td>

                                    <td>

                                        <div className="action-group">

                                            <Link
                                                className="detail-btn"
                                                to={`/penyewa/${item.id}`}
                                            >

                                                <Eye size={16} />

                                                Detail

                                            </Link>

                                            <Link
                                                className="edit-btn"
                                                to={`/penyewa/edit/${item.id}`}
                                            >

                                                <Pencil size={16} />

                                                Edit

                                            </Link>

                                            <button
                                                className="delete-btn"
                                                onClick={() =>
                                                    handleDelete(item.id)
                                                }
                                            >

                                                <Trash2 size={16} />

                                                Hapus

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="6"
                                    style={{ textAlign: "center" }}
                                >

                                    Data tidak ditemukan

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Penyewa;