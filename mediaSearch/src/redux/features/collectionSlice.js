import { createSlice } from "@reduxjs/toolkit";
import { toast, Zoom } from "react-toastify";
const initialState = {
  items: JSON.parse(localStorage.getItem("collections")) || [],
};
export const collectionSlice = createSlice({
  name: "collections",
  initialState,
  reducers: {
    addToCollections: (state, action) => {
      const alreadyExists = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (!alreadyExists) {
        state.items.push(action.payload);
        localStorage.setItem("collections", JSON.stringify(state.items));
      }
    },
    removeToCollections: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);

      localStorage.setItem("collections", JSON.stringify(state.items));
    },
    clearCollections: (state, action) => {
      state.items = [];
      localStorage.removeItem("collections");
    },
    addToToast: () => {
      toast.success("🦄 added To Collections!", {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: 0,
        theme: "dark",
        transition: Zoom,
      });
    },
    removeToast: () => {
      toast.error("🦄 remove from collections!", {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: 0,
        theme: "dark",
        transition: Zoom,
      });
    },
  },
});

export const {
  addToCollections,
  removeToCollections,
  clearCollections,
  addToToast,
  removeToast,
} = collectionSlice.actions;

export default collectionSlice.reducer;
