import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { saveToLocalStorage } from "../helpers/localStorage.jsx";

const initialState = {
  user: {
    name: "",
    email: "",
    userId: "",
    role: "",
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      console.log("the action payload", action.payload);
      state.user = action.payload;
    },
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
