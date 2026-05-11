const ProductCard = ({ producto, agregarAlCarrito }) => {
  return (
    <div className="tarjeta-producto">
      <img src={producto.imagen} alt={producto.nombre} width="150" />
      <h3>{producto.nombre}</h3>
      <p>
        <strong>${producto.precio}</strong>
      </p>
      <p>{producto.descripcion}</p>
      <button onClick={() => agregarAlCarrito(producto)}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ProductCard;
