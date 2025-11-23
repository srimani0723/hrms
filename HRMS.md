# Title

    * Human Resource Management System (HRMS)

## Objective

    * Build a simple Human Resource Management System (HRMS)

## Tech Stack

    * Frontend: ReactJs
    * Backend: NodeJs,ExpressJs,JWT
    * Database: PostgreSQL, ORM(Sequelize)

## Completion Instructions

### Functionality

#### Must Have

    * Frontend:
        - Display list of employees
        - Display a list of teams.
        - Show which employees belong to which teams.
        - Provide forms for creating employees and teams.
    * Backend:
        - authentication (users must create an organisation account and sign in)
        - CRUD Operations: Allow for the updating and deletion of employees and teams.
        - employee ↔ team many-to-many relationship

#### Nice to Have

    Frontend:
    - Design a simple but effective UI for managing employees and teams.
    Backend:

#### Pages

    - Page: Login
      PageDetails: Login
      Navigation:

    - Page: RegisterOrganisation
      PageDetails: RegisterOrganisation
      Navigation:

    - Page: Dashboard
      PageDetails: Dashboard
      Navigation:

    - Page: Employees
      PageDetails:
      Navigation:

    - Page: Teams
      PageDetails:
      Navigation:

    - Page: EmployeeForm
      PageDetails:
      Navigation:

    - Page: TeamForm
      PageDetails:
      Navigation:

    - Page: Home
      PageDetails:
      Navigation:/login, /register

#### Tables

**Core tables**

- `users` (people who log in; belong to organisation)
- `organisations` (one per company)
- `employees` (employee records)
- `teams`
- `employee_teams` (join table for many-to-many)
- `logs` (audit trail)
- (Optional) `roles` or permissions

#### CRUD APIs EndPoints

    - Employees
        - `GET /api/employees` — list all employees for org
        - `GET /api/employees/:id`
        - `POST /api/employees` — create
        - `PUT /api/employees/:id` — update
        - `DELETE /api/employees/:id` — delete
    - Teams
        - `GET /api/teams`, `POST /api/teams`, `PUT /api/teams/:id`, `DELETE /api/teams/:id`
    - Team assignment
        - `POST /api/teams/:teamId/assign` — body `{ employeeId }` or batch `{ employeeIds: [] }`
        - `DELETE /api/teams/:teamId/unassign` — remove assignment
    - Each route should
        - Validate input (lightweight validation).
        - Ensure organisation_id ownership.
        - Insert a log row describing the action (who did what, ids involved).

        - Logging example (concept)
        await Log.create({
        organisation_id: req.user.orgId,
        user_id: req.user.userId,
        action: 'assigned_employee_to_team',
        meta: { employeeId, teamId }
        });

### Guidelines to develop a project

#### Must Have

    - Must be pushed to Github

#### Nice to Have

    List the additional/suggested guidelines to follow while developing the project, mentioned in the Assignment, if any

### Submission Instructions

#### Must Have

    1. Add README with setup instructions (how to run DB migrations, start backend, start frontend).
    2. Add seed script for sample data.
    3. Deployment options:
    - Backend: Heroku, Render, Railway, or VPS. Provide DB credentials via env vars.
    - Frontend: Vercel / Netlify.

#### Nice to Have

    - (Optional) Dockerize: `docker-compose.yml` with services: `db`, `backend`, `frontend`.

## Resources

### Design files

    List the references of design files required for the Assignment

### APIs

    Own Backend creation

### Third-party packages

    dotenv, nodemon, bcrypt, axios, localStorage, js-cookie, jsonwebtoken
