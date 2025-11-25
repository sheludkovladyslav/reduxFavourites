import { useSelector, useDispatch } from "react-redux";
import { getProducts } from "../redux/selectors";

const Products = () => {
  const products = useSelector(getProducts);
  const dispatch = useDispatch();

  const handleToggle = (id) => {
    dispatch({ type: "products/toggleFavourite", payload: id });
  };

  return (
    <div>
      <h1>All products</h1>

      <div style={{ display: "grid", gap: "20px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{ border: "1px solid #ccc", padding: "15px" }}
          >
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <p>Ціна: {product.price}</p>

            <input
              type="checkbox"
              checked={product.favourited}
              onChange={() => handleToggle(product.id)}
            />
            <p>{product.favourited ? "В обраному" : "Додати в обране"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
