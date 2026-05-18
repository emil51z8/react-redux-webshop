import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.cart.push(action.payload);
    },

    removeItem: (state, action) => {
      const index = state.cart.findIndex((bike) => bike.id === action.payload);
      if (index !== -1) {
        state.cart.splice(index, 1);
      }
    },

    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;