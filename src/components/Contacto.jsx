import { useState } from "react";

function Contacto() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);

  const enviarMensaje = () => {
    if (nombre === "" || email === "") {
      alert("Por favor completa todos los campos");
      return;
    }
    setEnviado(true);
  };

  return (
    <div className="contacto-form">
      {enviado ? (
        <p className="contacto-exito"> Mensaje enviado, {nombre}. Te contactaremos a {email}</p>
      ) : (
        <>
          <input
            className="search-input"
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            className="search-input"
            type="email"
            placeholder="Tu correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="contacto-btn" onClick={enviarMensaje}>
            Enviar mensaje
          </button>
        </>
      )}
      <p style={{ marginTop: "15px", color: "#555" }}>📧 techstore@gmail.com</p>
      <p style={{ color: "#555" }}>📞 +593 Ecuador</p>
    </div>
  );
}

export default Contacto;