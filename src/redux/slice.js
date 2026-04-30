import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalAmount: 0,
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find(
        (x) => x._id === action.payload._id
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }

      state.totalQuantity += 1;
      state.totalAmount += action.payload.price;
    },

    decreaseCart: (state, action) => {
      const item = state.items.find(
        (x) => x._id === action.payload._id
      );

      if (!item) return;

      item.quantity -= 1;
      state.totalQuantity -= 1;
      state.totalAmount -= action.payload.price;

      if (item.quantity <= 0) {
        state.items = state.items.filter(
          (x) => x._id !== action.payload._id
        );
      }
    },

    removeItem: (state, action) => {
      const item = state.items.find(
        (x) => x._id === action.payload._id
      );

      if (!item) return;

      state.totalQuantity -= item.quantity;
      state.totalAmount -= item.price * item.quantity;

      state.items = state.items.filter(
        (x) => x._id !== action.payload._id
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.totalAmount = 0;
      state.totalQuantity = 0;
    },
  },
});

export const {
  addToCart,
  decreaseCart,
  removeItem,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;