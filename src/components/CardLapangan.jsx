function CardLapangan(props) {
    return (
        <div className="card">
            <h2>{props.nama}</h2>

            <p>
                <b>Jenis Lapangan :</b> {props.jenis}
            </p>

            <p>
                <b>Harga / Jam :</b> Rp {props.harga}
            </p>
        </div>
    );
}

export default CardLapangan;