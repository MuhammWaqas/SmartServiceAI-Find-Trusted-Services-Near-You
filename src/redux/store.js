import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cartReducer from "./slice";
import authReducer from "./authSlice";
import checkoutReducer from "./checkoutSlice";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import storage from "redux-persist/lib/storage";

// Combine reducers
const rootReducer = combineReducers({
  cart: cartReducer,
  auth: authReducer,
  checkout: checkoutReducer,
});

// Persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "checkout", "auth"],
};

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// FIXED STORE
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }),
});

// Persistor
export const persistor = persistStore(store);
