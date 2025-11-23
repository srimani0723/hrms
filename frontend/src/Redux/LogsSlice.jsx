import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const API_URL = import.meta.env.VITE_URL;

export const fetchLogs = createAsyncThunk("logs/fetch", async () => {
  const token = Cookies.get("token");
  const response = await axios.get(`${API_URL}/logs/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data; // assuming your backend wraps logs in data field
});

const logsSlice = createSlice({
  name: "logs",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {
    // Add reducers here if you want to manipulate logs state directly
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLogs.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchLogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default logsSlice.reducer;
