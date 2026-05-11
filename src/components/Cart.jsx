const Cart = ({ carrito, eliminarUltimo }) => {
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);

  return (
    <div className="seccion-carrito">
      <h2>Tu Carrito</h2>
      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          <ul>
            {carrito.map((item, index) => (
              <p key={index}>
                {item.nombre} - ${item.precio}
              </p>
            ))}
          </ul>
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={eliminarUltimo} className="borrar">
            Borrar
          </button>
        </>
      )}
    </div>
  );
};
export default Cart;
