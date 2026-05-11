import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

const productosIniciales = [
  {
    id: 1,
    nombre: "Soporte para Laptop",
    precio: 49.99,
    imagen:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    descripcion:
      "Soporte ergonómico de aluminio que mejora la postura y la organización del espacio de trabajo. Altura e inclinación ajustables.",
  },
  {
    id: 2,
    nombre: "Teclado Mecánico",
    precio: 129.99,
    imagen:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop",
    descripcion:
      "Teclado mecánico con retroiluminación RGB y switches Cherry MX. Perfecto para gaming y entusiastas de la escritura.",
  },
  {
    id: 3,
    nombre: "USB-C Hub",
    precio: 39.99,
    imagen:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&h=500&fit=crop",
    descripcion:
      "Hub USB-C multipuerto con HDMI, USB 3.0 y lector de tarjetas SD. Expande la conectividad de tu laptop.",
  },
  {
    id: 4,
    nombre: "Mouse Inalámbrico",
    precio: 29.99,
    imagen:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    descripcion:
      "Mouse inalámbrico ergonómico con seguimiento de precisión y batería de larga duración. Cómodo para uso prolongado.",
  },
];

export function obtenerProductos() {
  return productosIniciales;
}

function App() {
  const [carrito, setCarrito] = useState([]);
  const productosIniciales = obtenerProductos();
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarUltimo = () => {
    setCarrito(carrito.slice(0, -1));
  };

  return (
    <div>
      <Navbar />
      <div>
        <h1 className="home-title">Bienvenido a mi Tienda</h1>
        <p className="home-subtitle">
          Descubre increibles productos en nuestra tienda
        </p>
      </div>
      <div className="container">
        <h2 className="page-title">Productos out</h2>
        <div className="layout">
          <ProductList
            productos={productosIniciales}
            agregarAlCarrito={agregarAlCarrito}
          />
          <Cart carrito={carrito} eliminarUltimo={eliminarUltimo} />
        </div>
      </div>
    </div>
  );
}
export default App;
