import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Stack,
  TextField,
  Autocomplete,
  Modal,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  assignEmployeesToTeam,
  unassignEmployeesFromTeam,
  closeForm,
} from "../Redux/assignEmployeesFormSlice";
import axios from "axios";
import Cookies from "js-cookie";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  width: 400,
  borderRadius: 1,
  maxHeight: "80vh",
  overflowY: "auto",
};

const AssignEmployeesForm = ({ teamId, onClose }) => {
  const dispatch = useDispatch();
  const { loading, error } =
    useSelector((state) => state.assignEmployeesForm) || {};
  const [allEmployees, setAllEmployees] = useState([]);
  const [selectedEmployees, setSelectedEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const token = Cookies.get("token");
        const res = await axios.get(`${import.meta.env.VITE_URL}/employees`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAllEmployees(res.data.data || []);
      } catch {
        alert("Failed to load employees.");
      }
    };
    fetchEmployees();
    setSelectedEmployees([]);
  }, [teamId]);

  const handleAssign = () => {
    if (selectedEmployees.length === 0) {
      alert("Select employees to assign.");
      return;
    }
    const employeeIds = selectedEmployees.map((emp) => emp.id);
    dispatch(assignEmployeesToTeam({ teamId, employeeIds })).then((res) => {
      if (!res.error) onClose();
    });
  };

  const handleUnassign = () => {
    if (selectedEmployees.length === 0) {
      alert("Select employees to unassign.");
      return;
    }
    const employeeIds = selectedEmployees.map((emp) => emp.id);
    dispatch(unassignEmployeesFromTeam({ teamId, employeeIds })).then((res) => {
      if (!res.error) onClose();
    });
  };

  return (
    <Box sx={modalStyle}>
      <Typography variant="h6" mb={2}>
        Assign / Unassign Employees to Team
      </Typography>
      <Autocomplete
        multiple
        options={allEmployees}
        getOptionLabel={(option) => `${option.first_name} ${option.last_name}`}
        value={selectedEmployees}
        onChange={(e, newValue) => setSelectedEmployees(newValue)}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Select Employees"
            placeholder="Employees"
          />
        )}
        sx={{ mb: 2 }}
        disableCloseOnSelect
      />
      {error && (
        <Typography color="error" mb={1}>
          {error}
        </Typography>
      )}
      <Stack direction="row" spacing={2} justifyContent="space-between">
        <Button variant="contained" disabled={loading} onClick={handleAssign}>
          {loading ? "Assigning..." : "Assign"}
        </Button>
        <Button
          variant="contained"
          color="error"
          disabled={loading}
          onClick={handleUnassign}
        >
          {loading ? "Unassigning..." : "Unassign"}
        </Button>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
      </Stack>
    </Box>
  );
};

export default AssignEmployeesForm;
