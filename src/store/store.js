import { configureStore } from "@reduxjs/toolkit";
import filmsSlice from "../features/filmSlice";

export const store = configureStore({
  reducer: {
    films: filmsSlice
  }
})