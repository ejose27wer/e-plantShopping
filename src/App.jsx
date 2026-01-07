import { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import CartItemPage from "./CartItem";
import "./App.css";

function App() {
  const [page, setPage] = useState("landing");

  const handleNavigate = (targetPage) => {
    if (targetPage === "home") {
      setPage("home"); 
    } else if (targetPage === "plants") {
      setPage("plants"); 
    } else if (targetPage === "cart") {
      setPage("cart");
    }
  };

  return (
    <>
      {page === "landing" ? (
        <div className="landing-page">
          <h1>🌿 Paradise Nursery</h1>
          <button onClick={() => setPage("home")}>Get Started</button>
        </div>
      ) : page === "home" || page === "plants" ? (
        <div>
          {page === "home" && <AboutUs />}
          <ProductList onNavigate={handleNavigate} />
        </div>
      ) : page === "cart" ? (
        <CartItemPage onNavigate={handleNavigate} />
      ) : null}
    </>
  );
}

export default App;
