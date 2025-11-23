import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./Employees";
import teamReducer from "./Teams";
import assignEmployeesFormReducer from "./assignEmployeesFormSlice";
import logsReducer from "./LogsSlice";
import uiReducer from "./uiSlice";

const Store = configureStore({
  reducer: {
    employees: employeeReducer,
    teams: teamReducer,
    assignEmployeesForm: assignEmployeesFormReducer,
    logs: logsReducer,
    ui: uiReducer,
  },
});

export default Store;
