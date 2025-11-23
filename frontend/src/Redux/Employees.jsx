import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const API_URL = import.meta.env.VITE_URL;

export const fetchEmployees = createAsyncThunk("employees/fetch", async () => {
  const token = Cookies.get("token");
  const response = await axios.get(`${API_URL}/employees`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
});

export const createEmployee = createAsyncThunk(
  "employees/create",
  async (employeeData) => {
    const token = Cookies.get("token");
    const response = await axios.post(`${API_URL}/employees`, employeeData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }
);

export const updateEmployee = createAsyncThunk(
  "employees/update",
  async ({ id, employeeData }) => {
    const token = Cookies.get("token");
    const response = await axios.put(
      `${API_URL}/employees/${id}`,
      employeeData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data.data;
  }
);

export const deleteEmployee = createAsyncThunk(
  "employees/delete",
  async (id) => {
    const token = Cookies.get("token");
    await axios.delete(`${API_URL}/employees/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return id;
  }
);

const employeesSlice = createSlice({
  name: "employees",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // create
      .addCase(createEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.data.push(action.payload);
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // update
      .addCase(updateEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.data.findIndex((e) => e.id === action.payload.id);
        if (index >= 0) {
          state.data[index] = action.payload;
        }
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // delete
      .addCase(deleteEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.data = state.data.filter((e) => e.id !== action.payload);
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default employeesSlice.reducer;
