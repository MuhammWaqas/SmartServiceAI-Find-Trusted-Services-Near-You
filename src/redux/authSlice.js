import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {

    // LOGIN
    login: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },

    // LOGOUT
    logout: (state) => {
      state.user = null;
      state.token = null;
    },

    // OPTIONAL: restore user (if needed)
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
  },
});

export const { login, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
