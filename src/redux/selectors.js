export const getProducts = (state) => state.products;

export const favouriteProducts = (state) =>
  state.products.filter((product) => product.favourited);

export const favouriteCount = (state) =>
  state.products.filter((product) => product.favourited).length;
