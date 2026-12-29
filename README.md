# ApnaBNB

ApnaBNB is a full-stack rental listing web application built with Node.js, Express.js, MongoDB, and EJS. It allows users to browse, create, edit, and delete property listings with server-side and client-side validation.

> **Current Status:** Phase 1 Complete (Core CRUD, Validation & Error Handling)

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Templating & UI:** EJS, Bootstrap, HTML5, CSS3, JavaScript
- **Validation:** Joi (server-side) & Bootstrap/JS form validation (client-side)

## Phase 1 Features

- **Full CRUD Functionality:** Create, view, edit, and delete property listings using RESTful routes.
- **Database Integration:** Connected to MongoDB using Mongoose schemas and models.
- **Input Validation:** Schema-level request validation with Joi (`schema.js`) alongside client-side form validation.
- **Error Handling:** Centralized async error handling using a `wrapAsync` utility and custom error responses.
- **Responsive UI:** Server-rendered views built with EJS and styled with Bootstrap.

## Project Structure

```text
apnabnb/
├── init/              # Sample data & database initialization script
├── models/            # Mongoose models
├── public/            # Static assets (CSS, client-side JS)
├── utilis/            # Utility helpers (e.g., wrapAsync)
├── views/             # EJS templates
├── .gitignore         # Ignored files (node_modules, .env)
├── app.js             # Main Express server entry point
├── package.json       # Project metadata and dependencies
└── schema.js          # Joi validation schemas
