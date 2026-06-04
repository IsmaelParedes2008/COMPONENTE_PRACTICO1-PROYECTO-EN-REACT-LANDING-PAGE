function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <h1>TechStore</h1>
      <nav>
        <a onClick={() => scrollTo("inicio")}>Inicio</a>
        <a onClick={() => scrollTo("productos")}>Productos</a>
        <a onClick={() => scrollTo("ofertas")}>Ofertas</a>
        <a onClick={() => scrollTo("contacto")}>Contacto</a>
      </nav>
    </header>
  );
}

export default Navbar;