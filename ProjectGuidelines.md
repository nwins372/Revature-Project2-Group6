# Project Instructions: Food Delivery System – React Frontend and Spring Boot Backend

## Section A – Frontend: React User Interface

### Project Overview

Build a React single-page application for a Food Delivery System. The app shows Restaurants and Dishes from a mock REST API (`json-server`).

Users can browse, search, and filter restaurants and dishes, view details, add dishes to a cart, and check out after logging in.

Work in teams of 3–4. Each member owns at least one feature.

**AI assistant usage is mandatory.** Use an AI assistant to generate your components, state, and API code. Review and test the code, and record each use in `AI_USAGE.md`.

### Required Technologies

- React (Create React App) with TypeScript
- React Router
- Fetch API or Axios
- React Hook Form (or controlled forms)
- json-server (mock REST API)
- Jest and React Testing Library
- Git and GitHub
- AI coding assistant (e.g., GitHub Copilot, ChatGPT, or Claude)

### Pages to Build

1. **Home** – Welcome page with links to restaurants. (Zayd)
2. **Restaurants** – List with search and filter (cuisine, rating). (Zayd)
3. **Restaurant Menu** – Dishes of one restaurant, filter by category, price, or veg/non-veg. (Aracely)
4. **Dish Details** – Details of one dish with an Add to Cart button. (Aracely)
5. **Login** – Simple login form. (Jamal)
6. **Cart and Checkout** – Visible only after login. (Winston)
7. **Not Found** – Shown for unknown URLs. (Jamal)

### Instructions

#### 1. Set Up the Project

Create a React app with TypeScript and a Git repository. Commit regularly.

#### 2. Set Up the API Consumer

After the development of backend endpoints by next week, you need to call those respective endpoints in React.

If you want to test it, you can use a Fake API.

#### 3. Build the Pages

Use an AI assistant to generate the components and pages listed above, and connect them with React Router.

#### 4. Fetch the Data

Create service functions and custom hooks to load restaurants and dishes. Show loading and error messages.

#### 5. Add Login and Cart

Use Context (`AuthContext` and `CartContext`) and save them in `localStorage`. Protect the Cart and Checkout pages.

#### 6. Validate Forms

Validate the login and checkout forms and show clear error messages.

#### 7. Test the App

Write Jest and React Testing Library tests for key components, hooks, and services.

#### 8. Document the Project

Write a README with setup steps and features, and keep `AI_USAGE.md` up to date.

---

## Section B – Backend: Spring Boot REST API

### Project Overview

Build a Spring Boot backend that provides the REST endpoints consumed by the React application created in Section A.

The backend replaces json-server and the simulated login and cart, and stores data in a database using Spring Data JPA. Endpoints are secured with Spring Security.

**AI assistant usage is mandatory for Section B as well.** Each participant builds the endpoints for the feature they owned in Section A, and records AI usage in `AI_USAGE.md`.

### Required Technologies

- Java 17 or later and Spring Boot 3.x
- Spring Web and Spring Data JPA
- Spring Security with JWT
- H2 (development) or MySQL/PostgreSQL
- JUnit 5 and MockMvc

### REST API Endpoints

All endpoints start with `/api` and return JSON. Field names must match the TypeScript types used in Section A.

#### Authentication

| Method | Endpoint | Used in the React App (Section A) | Access |
|---|---|---|---|
| POST | `/api/auth/login` | Login form – returns a JWT and user details | Public |
| GET | `/api/auth/me` | Restore the logged-in user (AuthContext) | USER |

#### Restaurants

| Method | Endpoint | Used in the React App (Section A) | Access |
|---|---|---|---|
| GET | `/api/restaurants` | Restaurants page – search (`q`) and filter (`cuisine`, `minRating`) | Public |
| GET | `/api/restaurants/{id}` | Restaurant Menu page – restaurant info | Public |
| GET | `/api/restaurants/{id}/dishes` | Restaurant Menu page – list of dishes | Public |

#### Dishes

| Method | Endpoint | Used in the React App (Section A) | Access |
|---|---|---|---|
| GET | `/api/dishes` | Dish search and filter (category, minPrice, maxPrice, veg) | Public |
| GET | `/api/dishes/{id}` | Dish Details page | Public |

#### Cart

| Method | Endpoint | Used in the React App (Section A) | Access |
|---|---|---|---|
| GET | `/api/cart` | Cart page – items and total | USER |
| POST | `/api/cart/items` | Add to Cart button (dishId, quantity) | USER |
| PUT | `/api/cart/items/{id}` | Change quantity in cart | USER |
| DELETE | `/api/cart/items/{id}` | Remove item from cart | USER |

#### Orders

| Method | Endpoint | Used in the React App (Section A) | Access |
|---|---|---|---|
| POST | `/api/orders` | Checkout form – place order from cart | USER |

### Security

- Restaurant and dish GET endpoints and login are public; cart and order endpoints require a valid JWT.
- Passwords are stored as BCrypt hashes.
- The React app sends the token in the `Authorization: Bearer <token>` header.
- Return `401` for a missing or invalid token, and allow CORS for `http://localhost:3000`.

### Instructions

#### 1. Set Up the Backend

Create a Spring Boot project and add it to the same Git repository as Section A.

#### 2. Create the Entities

Create JPA entities and repositories for:

- Restaurant
- Dish
- User
- CartItem
- Order

Seed them with the Section A restaurants, dishes, and test users.

#### 3. Build the Endpoints

Implement the endpoints listed in the REST API Endpoints table.

#### 4. Apply Security

Secure the endpoints as described in the Security section.

#### 5. Connect the React App

Change the Section A API base URL from json-server to the Spring Boot API, and replace the simulated login and cart with the endpoints above.

#### 6. Add Seed Data

Make sure to include some seed data in the Spring Boot data source (whether using H2 or an SQL database).

### Important: Individual Integration Requirement

Each participant in the group must successfully integrate at least one React feature from Section A with a Spring Boot backend endpoint (from the REST API Endpoints table) to demonstrate their understanding of both React and Spring in the project.

Each participant should be able to demonstrate and explain their integrated endpoint end to end during evaluation.