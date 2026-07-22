import { useEffect, useState } from "react";
import { MapPinned } from "lucide-react";

import api from "../api/axios";

import "../styles/Table.css";

function Lapangan() {

    const [lapangan, setLapangan] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadLapangan();

    }, []);

    const loadLapangan = async () => {

        try {

            const response = await api.get("/lapangan");

            setLapangan(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    function formatRupiah(angka) {

        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(angka);

    }

    return (

        <div className="table-page">

            <div className="page-header">

                <h1 className="page-title">

                    <MapPinned size={32} />

                    Data Lapangan

                </h1>

                <p className="total-data">

                    Total Lapangan :
                    <strong> {lapangan.length}</strong>

                </p>

            </div>

            <div className="table-card">

                <table>

                    <thead>

                        <tr>

                            <th>No</th>
                            <th>Nama Lapangan</th>
                            <th>Jenis Lapangan</th>
                            <th>Harga / Jam</th>

                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan="4"
                                    style={{ textAlign: "center" }}
                                >
                                    Memuat data...
                                </td>

                            </tr>

                        ) : lapangan.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="4"
                                    style={{ textAlign: "center" }}
                                >
                                    Belum ada data lapangan.
                                </td>

                            </tr>

                        ) : (

                            lapangan.map((item, index) => (

                                <tr key={item.id}>

                                    <td>{index + 1}</td>

                                    <td>{item.nama_lapangan}</td>

                                    <td>{item.jenis_lapangan}</td>

                                    <td>{formatRupiah(item.harga_per_jam)}</td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Lapangan;