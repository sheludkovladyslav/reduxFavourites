import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Favourites from "./components/Favourites";
import Products from "./components/Products";
import { Link } from "react-router-dom";
function App() {
  return (
    <>
      <header>
        <Link to={"/"}>Products</Link>
        <Link to={"/favourites"}>Favourites</Link>
      </header>

      <Routes>
        <Route path="/" element={<Products></Products>}></Route>
        <Route path="/favourites" element={<Favourites />}></Route>
      </Routes>
    </>
  );
}

export default App;
