import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "cart";

function loadCart() {
  const cart = localStorage.getItem(STORAGE_KEY);
  return cart ? JSON.parse(cart) : [];
}

const initialState = {
  cart: loadCart(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.cart.push(action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    },

    removeItem: (state, action) => {
      const index = state.cart.findIndex((bike) => bike.id === action.payload);
      if (index !== -1) {
        state.cart.splice(index, 1);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    },
    clearCart: (state, action) => {
      state.cart = [];
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
