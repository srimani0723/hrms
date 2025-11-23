import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
} from "@mui/material";

const TeamForm = ({ initialData = {}, onSubmit, onClose, isSubmitting }) => {
  const [form, setForm] = useState({
    organisation_id: "",
    name: "",
    description: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm((prev) => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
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
      <Paper sx={{ padding: "2rem", width: "60%", maxWidth: 500 }}>
        <Typography
          variant="h4"
          sx={{ textAlign: "center", paddingBottom: "15px" }}
        >
          {form.id ? "Edit Team" : "Create Team"}
        </Typography>
        <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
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
            name="name"
            label="Team Name"
            value={form.name}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          <TextField
            name="description"
            label="Description"
            value={form.description}
            onChange={handleChange}
            multiline
            rows={3}
            disabled={isSubmitting}
          />
          <Stack direction="row" spacing={2} justifyContent="flex-end">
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

export default TeamForm;
