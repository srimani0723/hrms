import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async (_, thunkAPI) => {
    try {
      const token = Cookies.get("token");

      const response = await axios.get(
        `${import.meta.env.VITE_URL}/employees`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Bearer token header
          },
        }
      );
      console.log(response); // log just the data
      return response.data; // return data so reducers get direct payload
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchTeams = createAsyncThunk(
  "teams/fetchTeams",
  async (_, thunkAPI) => {
    try {
      const token = Cookies.get("token");

      const response = await axios.get(`${import.meta.env.VITE_URL}/teams`, {
        headers: {
          Authorization: `Bearer ${token}`, // Bearer token header
        },
      });
      console.log(response); // log just the data
      return response.data; // return data so reducers get direct payload
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchLogs = createAsyncThunk(
  "logs/fetchLogs",
  async (_, thunkAPI) => {
    try {
      const token = Cookies.get("token");

      const response = await axios.get(`${import.meta.env.VITE_URL}/logs/all`, {
        headers: {
          Authorization: `Bearer ${token}`, // Bearer token header
        },
      });
      console.log(response); // log just the data
      return response.data; // return data so reducers get direct payload
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);
