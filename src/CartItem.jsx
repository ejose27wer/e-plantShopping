import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, updateQuantity } from "./CartSlice";
import Navbar from "./Navbar";

const CartItemPage = ({ onNavigate }) => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const cartItems = Object.values(cart.items);

  return (
    <div>
      <Navbar onNavigate={onNavigate} />
      <div style={{ padding: "20px" }}>
        <h2>Shopping Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <img src={item.image} alt={item.name} style={styles.image} />
                <div>
                  <h4>{item.name}</h4>
                  <p>Unit Price: ₱{item.price}</p>
                  <p>Total: ₱{item.price * item.quantity}</p>
                </div>
                <div style={styles.buttons}>
                  <button
                    onClick={() =>
                      item.quantity > 1
                        ? dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                        : dispatch(removeItem(item.id))
                    }
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(addItem(item))}>+</button>
                  <button onClick={() => dispatch(removeItem(item.id))}>Delete</button>
                </div>
              </div>
            ))}

            <h3>Total Amount: ₱{cart.totalPrice}</h3>

            <div style={{ marginTop: "20px" }}>
              <button onClick={() => alert("Checkout Coming Soon!")}>Checkout</button>
              <button style={{ marginLeft: "10px" }} onClick={() => onNavigate("plants")}>
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  cartItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "15px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    background: "white",
  },
  image: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
  },
  buttons: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    marginLeft: "auto",
  },
};

export default CartItemPage;
