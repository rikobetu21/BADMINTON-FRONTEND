function CardFasilitas(props) {
    return (
        <div className="card">
            <h2>{props.nama}</h2>

            <p>
                <b>Harga :</b> Rp {props.harga}
            </p>
        </div>
    );
}

export default CardFasilitas;