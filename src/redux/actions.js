export const toggleFavourite = (id) => {
  return {
    type: "products/toggleFavourite",
    payload: id,
  };
};

export const clearFavourites = () => {
  return {
    type: "products/clearFavourites",
  };
};
