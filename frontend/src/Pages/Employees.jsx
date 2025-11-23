import React, { useEffect, useState } from "react";
import SideBar from "../Components/SideBar";
import Header from "../Components/Header";
import {
  Box,
  Button,
  Stack,
  Typography,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Card,
  CardContent,
  Modal,
  useMediaQuery,
  useTheme,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../Redux/Employees";
import EmployeeForm from "./EmployeeForm";

const Employees = () => {
  const [open, setOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const dispatch = useDispatch();
  const {
    data: employees,
    loading,
    error,
  } = useSelector((state) => state.employees);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleCreate = () => {
    setEditingEmployee(null);
    setOpen(true);
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setOpen(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?"))
      return;
    dispatch(deleteEmployee(id));
  };

  const handleFormSubmit = (formData) => {
    if (editingEmployee) {
      dispatch(
        updateEmployee({ id: editingEmployee.id, employeeData: formData })
      ).then(() => {
        setOpen(false);
        setEditingEmployee(null);
      });
    } else {
      dispatch(createEmployee(formData)).then(() => {
        setOpen(false);
      });
    }
  };

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const renderTable = () => (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 900 }} aria-label="employees table">
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Designation</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Salary</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Job Level</TableCell>
            <TableCell>Team Name</TableCell>
            <TableCell>Edit</TableCell>
            <TableCell>Delete</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((emp) => (
            <TableRow
              key={emp.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell>{emp.first_name + " " + emp.last_name}</TableCell>
              <TableCell>{emp.email}</TableCell>
              <TableCell>{emp.designation}</TableCell>
              <TableCell>{emp.department}</TableCell>
              <TableCell>{emp.salary}</TableCell>
              <TableCell>{emp.location}</TableCell>
              <TableCell>{emp.job_level}</TableCell>
              <TableCell>{emp.team_name || "Unassigned"}</TableCell>
              <TableCell>
                <IconButton
                  onClick={() => handleEdit(emp)}
                  aria-label="edit employee"
                >
                  <EditIcon />
                </IconButton>
              </TableCell>
              <TableCell>
                <IconButton
                  onClick={() => handleDelete(emp.id)}
                  aria-label="delete employee"
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderCardList = () => (
    <Stack spacing={2}>
      {employees.map((emp) => (
        <Card key={emp.id} variant="outlined" sx={{ maxWidth: 360 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {emp.first_name} {emp.last_name}
            </Typography>
            <Typography>Email: {emp.email}</Typography>
            <Typography>Designation: {emp.designation}</Typography>
            <Typography>Department: {emp.department}</Typography>
            <Typography>Location: {emp.location}</Typography>
            <Typography>Job Level: {emp.job_level}</Typography>
            <Typography>Salary: {emp.salary}</Typography>
            <Typography>Team Name: {emp.team_name || "Unassigned"}</Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Button
                variant="outlined"
                onClick={() => handleEdit(emp)}
                fullWidth
              >
                Edit
              </Button>
              <Button
                variant="outlined"
                color="error"
                onClick={() => handleDelete(emp.id)}
                fullWidth
              >
                Delete
              </Button>
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );

  return (
    <Stack direction={"column"} sx={{ height: "100%" }}>
      <Header />
      <Stack direction={"row"} sx={{ height: "100%", width: "100%" }}>
        <SideBar />
        <Box
          sx={{
            width: "100%",
            overflow: "auto",
            padding: "1rem",
            backgroundColor: "#E8E8E8",
          }}
        >
          <Stack
            direction={"row"}
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "white",
              padding: "1rem",
            }}
          >
            <Typography variant="h6">Employees</Typography>
            <Button variant="outlined" onClick={handleCreate}>
              Create
            </Button>
          </Stack>

          <Stack sx={{ mt: 2 }}>
            {error ? (
              <Typography color="error">{error}</Typography>
            ) : loading ? (
              <Typography>Loading...</Typography>
            ) : isMobile ? (
              renderCardList()
            ) : (
              renderTable()
            )}
          </Stack>
        </Box>
      </Stack>
      <Modal open={open} onClose={() => setOpen(false)}>
        <EmployeeForm
          initialData={editingEmployee}
          onClose={() => setOpen(false)}
          onSubmit={handleFormSubmit}
          isSubmitting={loading}
        />
      </Modal>
    </Stack>
  );
};

export default Employees;
