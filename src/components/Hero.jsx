import { useState } from "react";

function Hero() {
  const [mensaje, setMensaje] = useState("La mejor tecnología al mejor precio");

  const verOfertas = () => {
    setMensaje("¡Oferta activada en TechStore!");
    document.getElementById("ofertas")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <h2>TechStore</h2>
      <p>{mensaje}</p>
      <button onClick={verOfertas}>
        Ver ofertas
      </button>
    </section>
  );
}

export default Hero;