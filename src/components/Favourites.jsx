import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { favouriteProducts } from "../redux/selectors";
import { favouriteCount } from "../redux/selectors";

export default function Favourites() {
  const favouritedProducts = useSelector(favouriteProducts);
  const count = useSelector(favouriteCount);

  const dispatch = useDispatch();

  const clearFavourites = () => {
    dispatch({ type: "products/clearFavourites" });
  };

  const handleToggle = (id) => {
    dispatch({ type: "products/toggleFavourite", payload: id });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <h2>Favourite Products</h2>
      <p>Favourited Products: {count}</p>

      {favouritedProducts.map((product) => (
        <div
          key={product.id}
          style={{ border: "1px solid #929292ff", padding: "15px" }}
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

      <button onClick={() => clearFavourites()}>Очистити Favourites</button>
    </div>
  );
}
