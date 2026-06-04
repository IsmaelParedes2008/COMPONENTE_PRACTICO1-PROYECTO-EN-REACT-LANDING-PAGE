import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Contacto from "./components/Contacto";
import "./App.css";

function App() {
  const productos = [
    { titulo: "Laptop Gamer", descripcion: "Alto rendimiento para juegos", precio: "999",
      imagen: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300" },
    { titulo: "iPhone 15", descripcion: "Cámara profesional y potencia", precio: "1199",
      imagen: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300" },
    { titulo: "Audífonos Bluetooth", descripcion: "Sonido premium sin cables", precio: "59", precioOferta: "45", oferta: true,
      imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300" },
    { titulo: "Monitor Gamer", descripcion: "Pantalla 144Hz Full HD", precio: "299",
      imagen: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300" },
    { titulo: "Teclado Mecánico", descripcion: "Switches RGB de alta calidad", precio: "89", precioOferta: "69", oferta: true,
      imagen: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300" },
    { titulo: "Mouse Gamer", descripcion: "Precisión y velocidad", precio: "49", precioOferta: "35", oferta: true,
      imagen: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300" },
    { titulo: "Smartwatch", descripcion: "Controla tu actividad física", precio: "199",
      imagen: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
    { titulo: "Tablet Samsung", descripcion: "Ideal para estudio y trabajo", precio: "349",
      imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300" },
  ];

  const [busqueda, setBusqueda] = useState("");

  const productosFiltrados = productos.filter((item) =>
    item.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const productosEnOferta = productos.filter((item) => item.oferta);

  return (
    <div>
      <Navbar />

      <section id="inicio">
        <Hero />
      </section>

      <section id="productos" className="products">
        <h2>Productos destacados</h2>
        <div className="search-container">
          <input
            className="search-input"
            type="text"
            placeholder="Buscar producto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="grid">
          {productosFiltrados.map((item, index) => (
            <Card
              key={index}
              titulo={item.titulo}
              descripcion={item.descripcion}
              precio={item.precio}
              precioOferta={item.precioOferta}
              imagen={item.imagen}
            />
          ))}
        </div>
      </section>

      <section id="ofertas" className="products">
        <h2>Ofertas especiales</h2>
        <div className="grid">
          {productosEnOferta.map((item, index) => (
            <Card
              key={index}
              titulo={item.titulo}
              descripcion={item.descripcion}
              precio={item.precio}
              precioOferta={item.precioOferta}
              imagen={item.imagen}
            />
          ))}
        </div>
      </section>

      <section id="contacto" className="products">
        <h2>Contacto</h2>
        <Contacto />
     </section>

      <Footer />
    </div>
  );
}

export default App;