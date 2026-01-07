import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {},          
  totalQuantity: 0,   
  totalPrice: 0,      
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    addItem: (state, action) => {
      const product = action.payload;

      if (state.items[product.id]) {
        state.items[product.id].quantity += 1;
      } else {
        state.items[product.id] = { ...product, quantity: 1 };
      }

      state.totalQuantity += 1;
      state.totalPrice += product.price;
    },

    removeItem: (state, action) => {
      const id = action.payload;
      const item = state.items[id];

      if (!item) return;

      state.totalQuantity -= item.quantity;
      state.totalPrice -= item.price * item.quantity;

      delete state.items[id];
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items[id];

      if (!item) return;
      if (quantity <= 0) {
        state.totalQuantity -= item.quantity;
        state.totalPrice -= item.price * item.quantity;
        delete state.items[id];
        return;
      }

      state.totalPrice -= item.price * item.quantity; 
      item.quantity = quantity;                        
      state.totalPrice += item.price * item.quantity; 

      state.totalQuantity = Object.values(state.items).reduce(
        (sum, item) => sum + item.quantity,
        0
      );
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

export default cartSlice.reducer;
