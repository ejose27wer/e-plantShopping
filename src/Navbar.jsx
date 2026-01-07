import { useSelector } from "react-redux";

const Navbar = ({ onNavigate }) => {
  const cart = useSelector((state) => state.cart);

  return (
    <nav style={styles.navbar}>
      <div style={styles.links}>
        <button onClick={() => onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate("plants")}>Plants</button>
        <button onClick={() => onNavigate("cart")}>
          Cart ({cart.totalQuantity})
        </button>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: "#2e7d32",
    color: "white",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
};

export default Navbar;
