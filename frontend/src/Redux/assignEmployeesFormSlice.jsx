import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const API_URL = import.meta.env.VITE_URL;

// Async thunks to assign/unassign employees to team
export const assignEmployeesToTeam = createAsyncThunk(
  "assignEmployees/assign",
  async ({ teamId, employeeIds }) => {
    const token = Cookies.get("token");
    const res = await axios.post(
      `${API_URL}/teams/${teamId}/assign`,
      { employeeIds },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data.data; // assuming backend wraps data in 'data'
  }
);

export const unassignEmployeesFromTeam = createAsyncThunk(
  "assignEmployees/unassign",
  async ({ teamId, employeeIds }) => {
    const token = Cookies.get("token");
    const res = await axios.delete(`${API_URL}/teams/${teamId}/unassign`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { employeeIds }, // delete with body
    });
    return res.data.data;
  }
);

const initialState = {
  open: false,
  teamId: null,
  loading: false,
  error: null,
};

const assignEmployeesFormSlice = createSlice({
  name: "assignEmployeesForm",
  initialState,
  reducers: {
    openForm(state, action) {
      state.open = true;
      state.teamId = action.payload; // teamId
      state.error = null;
    },
    closeForm(state) {
      state.open = false;
      state.teamId = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(assignEmployeesToTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(assignEmployeesToTeam.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(assignEmployeesToTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(unassignEmployeesFromTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(unassignEmployeesFromTeam.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(unassignEmployeesFromTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { openForm, closeForm } = assignEmployeesFormSlice.actions;
export default assignEmployeesFormSlice.reducer;
