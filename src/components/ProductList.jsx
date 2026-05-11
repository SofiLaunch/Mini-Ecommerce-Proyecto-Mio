import ProductCard from "./ProductCard";

const ProductList = ({ productos, agregarAlCarrito }) => {
  return (
    <div className="product-list">
      {productos.map((prod) => (
        <ProductCard
          key={prod.id}
          producto={prod}
          agregarAlCarrito={agregarAlCarrito}
        />
      ))}
    </div>
  );
};
export default ProductList;
