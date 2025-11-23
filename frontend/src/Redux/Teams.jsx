import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const API_URL = import.meta.env.VITE_URL;

// Async thunks for Teams API
export const fetchTeams = createAsyncThunk("teams/fetch", async () => {
  const token = Cookies.get("token");
  const res = await axios.get(`${API_URL}/teams`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data; // unwrap backend data: { data: [...] }
});

export const createTeam = createAsyncThunk("teams/create", async (teamData) => {
  const token = Cookies.get("token");
  const res = await axios.post(`${API_URL}/teams`, teamData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
});

export const updateTeam = createAsyncThunk(
  "teams/update",
  async ({ id, teamData }) => {
    const token = Cookies.get("token");
    const res = await axios.put(`${API_URL}/teams/${id}`, teamData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data.data;
  }
);

export const deleteTeam = createAsyncThunk("teams/delete", async (id) => {
  const token = Cookies.get("token");
  await axios.delete(`${API_URL}/teams/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return id;
});

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const teamSlice = createSlice({
  name: "teams",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeams.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTeams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTeam.fulfilled, (state, action) => {
        state.loading = false;
        state.data.push(action.payload);
      })
      .addCase(createTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTeam.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.data.findIndex(
          (team) => team.id === action.payload.id
        );
        if (index !== -1) {
          state.data[index] = action.payload;
        }
      })
      .addCase(updateTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTeam.fulfilled, (state, action) => {
        state.loading = false;
        state.data = state.data.filter((team) => team.id !== action.payload);
      })
      .addCase(deleteTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default teamSlice.reducer;
