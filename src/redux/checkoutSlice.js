import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  address: "",
  location: {
    lat: null,
    lng: null,
  },
  paymentMethod: "COD",

  schedule: {
    date: "",
    time: "",
  },
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    // ADDRESS
    setAddress: (state, action) => {
      state.address = action.payload;
    },

    // LOCATION (SAFE MERGE)
    setLocation: (state, action) => {
      state.location = {
        ...state.location,
        ...action.payload,
      };
    },

    // PAYMENT
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },

    // DATE + TIME (CLEAN STRUCTURE)
    setSchedule: (state, action) => {
      state.schedule.date = action.payload.date;
      state.schedule.time = action.payload.time;
    },

    // RESET (SAFE CLONE)
    clearCheckout: () => ({
      ...initialState,
    }),
  },
});

export const {
  setAddress,
  setLocation,
  setPaymentMethod,
  setSchedule,
  clearCheckout,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;