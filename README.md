# Food Delivery System

A full-stack food delivery application being developed with a React and TypeScript frontend and a Spring Boot REST API. The frontend is organized as a single-page app with routes for the home page, restaurants, restaurant menus, dish details, login, cart, checkout, and not-found pages.

The frontend is currently an initial scaffold with placeholder page content. The `backend/` directory is reserved for the Spring Boot service and is not implemented yet. A JSON Server mock API is included for frontend development.

## Project layout

```text
frontend/   React, TypeScript, and JSON Server mock API
backend/    Reserved for the Spring Boot REST API
```

## Requirements

- Node.js and npm
- Java 17 or later for the planned Spring Boot backend

## Run the frontend

Open a terminal in the repository root and install the frontend dependencies:

```sh
cd frontend
npm install
```

Start the React development server:

```sh
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Run the mock API

In a second terminal, start from the repository root:

```sh
cd frontend
npm run api
```

The JSON Server API is available at [http://localhost:3001](http://localhost:3001). Its initial data in `frontend/db.json` is empty.

## Other frontend commands

Run TypeScript checking:

```sh
cd frontend
npm run typecheck
```

Run the test suite:

```sh
cd frontend
npm test
```

Create a production build:

```sh
cd frontend
npm run build
```

## Project guidelines

See [ProjectGuidelines.md](./ProjectGuidelines.md) for the planned frontend features, backend endpoints, and technology requirements. AI-assisted work is recorded in [AI_USAGE.md](./AI_USAGE.md).
