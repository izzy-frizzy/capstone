Description:
Pro-Tasker is a full-stack project management app built with the MERN stack (MongoDB, Express, React, Node). Users create an account, log in, and manage their own projects. Each project has tasks that move through three stages: To Do, In Progress and Done.

Features:
Register and log in with email and password. Passwords are hashed with bcrypt and sessions use JWTs.
Create, view, edit and delete projects.
Add, edit, move and delete tasks inside a project, shown on a three-column board.
Private data: every project and task belongs to one user. The API checks ownership on every request, so you can only read or change your own data.
Responsive layout that works on desktop and mobile.
Error messages for failed logins, failed saves and unreachable servers.
Local setup: prerequisites, then separate steps for the server and the client. It includes a table of the .env variables (PORT, MONGO_URI, JWT_SECRET, VITE_BASE_URL), the Atlas IP allowlist reminder, and the commands to run each part.

API endpoints: tables for authentication, projects and tasks, with the method, path, request body and what each does. It also lists the auth header format and a status-code table.

the link to the deployed site: https://pro-tasker-project.netlify.app/login