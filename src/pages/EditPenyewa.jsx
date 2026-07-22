import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

import "../styles/Form.css";

function EditPenyewa() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [nama, setNama] = useState("");
    const [noHp, setNoHp] = useState("");
    const [tanggal, setTanggal] = useState("");
    const [lapangan, setLapangan] = useState("");
    const [status, setStatus] = useState("Menunggu");

    useEffect(() => {

        api
            .get(`/penyewa/${id}`)
            .then((response) => {

                const data = response.data;

                setNama(data.nama);
                setNoHp(data.no_hp);
                setTanggal(data.tanggal_sewa);
                setLapangan(data.lapangan_id);
                setStatus(data.status);

            })
            .catch((error) => {

                console.log(error);

            });

    }, [id]);

    function handleSubmit(e) {

        e.preventDefault();

        api
            .put(`/penyewa/${id}`, {

                nama: nama,

                no_hp: noHp,

                tanggal_sewa: tanggal,

                lapangan_id: lapangan,

                status: status

            })

            .then(() => {

                alert("Data berhasil diperbarui.");

                navigate("/penyewa");

            })

            .catch((error) => {

                console.log(error);

                alert("Gagal memperbarui data.");

            });

    }

    return (

        <div className="form-card">

            <h2>Edit Penyewa</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">

                    <label>Nama Penyewa</label>

                    <input
                        type="text"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                    />

                </div>

                <div className="form-group">

                    <label>No HP</label>

                    <input
                        type="text"
                        value={noHp}
                        onChange={(e) => setNoHp(e.target.value)}
                    />

                </div>

                <div className="form-group">

                    <label>Tanggal Sewa</label>

                    <input
                        type="date"
                        value={tanggal}
                        onChange={(e) => setTanggal(e.target.value)}
                    />

                </div>

                <div className="form-group">

                    <label>Lapangan</label>

                    <select
                        value={lapangan}
                        onChange={(e) => setLapangan(e.target.value)}
                    >

                        <option value="1">Lapangan A Premium</option>

                        <option value="2">Lapangan B</option>

                        <option value="3">Lapangan C</option>

                    </select>

                </div>

                <div className="form-group">

                    <label>Status</label>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >

                        <option value="Menunggu">Menunggu</option>

                        <option value="Dikonfirmasi">Dikonfirmasi</option>

                        <option value="Selesai">Selesai</option>

                    </select>

                </div>

                <button type="submit">

                    Update Penyewa

                </button>

            </form>

        </div>

    );

}

export default EditPenyewa;