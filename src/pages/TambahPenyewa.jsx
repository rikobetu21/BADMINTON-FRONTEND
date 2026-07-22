import { useState } from "react";
import api from "../api/axios";

function TambahPenyewa() {

    // State
    const [nama, setNama] = useState("");
    const [noHp, setNoHp] = useState("");
    const [tanggal, setTanggal] = useState("");
    const [lapangan, setLapangan] = useState("");
    const [status, setStatus] = useState("Menunggu");

    // Event Submit
    function handleSubmit(e) {
        e.preventDefault();

        api
            .post("/penyewa", {
                nama: nama,
                no_hp: noHp,
                tanggal_sewa: tanggal,
                lapangan_id: lapangan,
                status: status,
            })
            .then((response) => {
                alert("Data penyewa berhasil ditambahkan!");

                // Kosongkan kembali form
                setNama("");
                setNoHp("");
                setTanggal("");
                setLapangan("");
                setStatus("Menunggu");
            })
            .catch((error) => {
                console.log(error);
                alert("Gagal menambahkan data!");
            });
    }

    return (
        <div className="form-card">
            <h2>Form Tambah Penyewa</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Nama Penyewa</label>
                    <input
                        type="text"
                        placeholder="Masukkan nama penyewa"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>No HP</label>
                    <input
                        type="text"
                        placeholder="Masukkan nomor HP"
                        value={noHp}
                        onChange={(e) => setNoHp(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Tanggal Sewa</label>
                    <input
                        type="date"
                        value={tanggal}
                        onChange={(e) => setTanggal(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Lapangan</label>

                    <select
                        value={lapangan}
                        onChange={(e) => setLapangan(e.target.value)}
                        required
                    >
                        <option value="">-- Pilih Lapangan --</option>
                        <option value="1">Lapangan A</option>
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
                    Simpan Penyewa
                </button>

            </form>
        </div>
    );
}

export default TambahPenyewa;