import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Paper,
  Typography,
  Box,
  Stack,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

const genderOptions = ["Male", "Female", "Other"];

const EmployeeForm = ({
  initialData = {},
  onSubmit,
  onClose,
  isSubmitting,
}) => {
  const [form, setForm] = useState({
    organisation_id: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    designation: "",
    department: "",
    job_level: "",
    location: "",
    salary: "",
    gender: "",
  });

  const isInitialDataSet = useRef(false);

  useEffect(() => {
    if (initialData && !isInitialDataSet.current) {
      setForm(initialData);
      isInitialDataSet.current = true;
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Container
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
      }}
    >
      <Paper
        sx={{
          padding: "2rem",
          width: "60%",
          maxWidth: "500px",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
        elevation={3}
      >
        <Typography
          variant="h4"
          sx={{ textAlign: "center", paddingBottom: "15px" }}
        >
          {form.id ? "Edit Employee" : "Create Employee"}
        </Typography>

        <Stack
          spacing={2}
          component="form"
          onSubmit={handleFormSubmit}
          noValidate
        >
          <TextField
            name="organisation_id"
            type="number"
            label="Organisation ID"
            value={form.organisation_id}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="first_name"
            label="First Name"
            value={form.first_name}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="last_name"
            label="Last Name"
            value={form.last_name}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="email"
            type="email"
            label="Email"
            value={form.email}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="phone"
            label="Phone"
            value={form.phone}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="designation"
            label="Designation"
            value={form.designation}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="department"
            label="Department"
            value={form.department}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="job_level"
            label="Job Level"
            value={form.job_level}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="location"
            label="Location"
            value={form.location}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="salary"
            type="number"
            label="Salary"
            value={form.salary}
            onChange={handleChange}
            required
            disabled={isSubmitting}
            inputProps={{ step: "0.01" }}
          />
          <TextField
            select
            name="gender"
            label="Gender"
            value={form.gender}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          >
            {genderOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>

          <Stack direction="row" spacing={2} justifyContent="flex-end" mt={2}>
            <Button variant="contained" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : form.id ? "Update" : "Create"}
            </Button>
            <Button
              variant="outlined"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
};

export default EmployeeForm;
