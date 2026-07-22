import { useEffect, useState } from "react";
import { BriefcaseBusiness } from "lucide-react";

import api from "../api/axios";

import "../styles/Table.css";

function Fasilitas() {

    const [fasilitas, setFasilitas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadFasilitas();

    }, []);

    const loadFasilitas = async () => {

        try {

            const response = await api.get("/fasilitas");

            setFasilitas(response.data);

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

                    <BriefcaseBusiness size={32} />

                    Data Fasilitas

                </h1>

                <p className="total-data">

                    Total Fasilitas :
                    <strong> {fasilitas.length}</strong>

                </p>

            </div>

            <div className="table-card">

                <table>

                    <thead>

                        <tr>

                            <th>No</th>

                            <th>Nama Fasilitas</th>

                            <th>Harga</th>

                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan="3"
                                    style={{ textAlign: "center" }}
                                >

                                    Memuat data...

                                </td>

                            </tr>

                        ) : fasilitas.length > 0 ? (

                            fasilitas.map((item, index) => (

                                <tr key={item.id}>

                                    <td>{index + 1}</td>

                                    <td>{item.nama_fasilitas}</td>

                                    <td>{formatRupiah(item.harga)}</td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="3"
                                    style={{ textAlign: "center" }}
                                >

                                    Belum ada data fasilitas.

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Fasilitas;