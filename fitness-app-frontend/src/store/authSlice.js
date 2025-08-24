import { createSlice } from "@reduxjs/toolkit";

function safeJSONParse(item) {
  try {
    return item ? JSON.parse(item) : null;
  } catch (e) {
    return null;
  }
}

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: safeJSONParse(localStorage.getItem("user")),
    token: localStorage.getItem("token") || null,
    userId: localStorage.getItem("userId") || null,
  },
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.userId = action.payload.user?.sub || null;

      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
      localStorage.setItem("userId", action.payload.user?.sub || "");
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.userId = null;
      localStorage.removeItem("user");
      localStorage.removeItem("userId");
      localStorage.removeItem("token");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
