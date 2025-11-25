const productsInitialState = {
  products: [
    {
      id: 0,
      title: "Туалетний папір",
      description:
        "М'який та якісний туалетний папір для щоденного використання.",
      price: 10,
      favourited: false,
    },
    {
      id: 1,
      title: "Зубна паста",
      description:
        "Освіжаюча зубна паста з м’ятою — забезпечує чистоту та свіжість на весь день.",
      price: 35,
      favourited: false,
    },
    {
      id: 2,
      title: "Рідке мило",
      description:
        "Ароматне рідке мило з алое вера, підходить для чутливої шкіри.",
      price: 25,
      favourited: false,
    },
    {
      id: 3,
      title: "Губка для посуду",
      description: "Набір із 5 губок, які чудово очищають жир та забруднення.",
      price: 15,
      favourited: false,
    },
    {
      id: 4,
      title: "Пральний порошок",
      description:
        "Універсальний порошок для автоматичного прання — ефективно видаляє плями.",
      price: 120,
      favourited: false,
    },
    {
      id: 5,
      title: "Вологі серветки",
      description:
        "М’які та зволожуючі серветки — ідеально підходять для щоденного використання.",
      price: 20,
      favourited: false,
    },
    {
      id: 6,
      title: "Пакети для сміття",
      description:
        "Міцні 60-літрові пакети — ідеальні для кухні та побутових потреб.",
      price: 18,
      favourited: false,
    },
    {
      id: 7,
      title: "Миючий засіб для посуду",
      description: "Концентрований засіб з лимоном — легко видаляє жир.",
      price: 22,
      favourited: false,
    },
  ],
};

export const rootReducer = (state = productsInitialState, action) => {
  switch (action.type) {
    case "products/toggleFavourite": {
      return {
        ...state,
        products: state.products.map((product) => {
          if (product.id !== action.payload) {
            return product;
          }
          return { ...product, favourited: !product.favourited };
        }),
      };
    }

    case "products/clearFavourites": {
      return {
        ...state,
        products: state.products.map((product) => ({
          ...product,
          favourited: false,
        })),
        favourites: [],
      };
    }

    default:
      return state;
  }
};
