import { useState } from "react";

function Card({ titulo, descripcion, precio, precioOferta, imagen }) {
  const [color, setColor] = useState("#000000");

  return (
    <div
      className="card"
      style={{ border: `4px solid ${color}`, boxShadow: `0px 0px 20px ${color}` }}
      onMouseEnter={() => setColor("#22d3ee")}
      onMouseLeave={() => {
        setColor("#0ea5e9");
        setTimeout(() => setColor("#000000"), 4000);
      }}
    >
      <img src={imagen} alt={titulo} className="card-img" />
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      {precioOferta ? (
        <div>
          <span className="precio-tachado">${precio}</span>
          <span className="precio-oferta">${precioOferta}</span>
        </div>
      ) : (
        <span>${precio}</span>
      )}
    </div>
  );
}

export default Card;