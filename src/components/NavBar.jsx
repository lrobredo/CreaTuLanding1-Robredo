import { Link } from "react-router-dom";
import CartWidget from "./CartWidget.jsx";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Mi Tienda</Link>
        
        <div className="navbar-nav me-auto">
          <Link className="nav-link" to="/category/electronics">Electrónica</Link>
          <Link className="nav-link" to="/category/clothing">Ropa</Link>
          <Link className="nav-link" to="/category/books">Libros</Link>
        </div>
        
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
