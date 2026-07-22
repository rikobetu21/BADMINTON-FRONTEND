import { Link } from "react-router-dom";

function CardPenyewa(props) {
    return (
        <div className="card">

            <h2>{props.nama}</h2>

            <p>
                <b>No HP :</b> {props.nohp}
            </p>

            <p>
                <b>Tanggal Sewa :</b> {props.tanggal}
            </p>

            <p>
                <b>Lapangan :</b> {props.lapangan}
            </p>

            <p>
                <b>Status :</b> {props.status}
            </p>

            <Link to={`/penyewa/${props.id}`}>
                <button>
                    Detail
                </button>
            </Link>

        </div>
    );
}

export default CardPenyewa;