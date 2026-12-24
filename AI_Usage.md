Zayd's Prompts:

Prompt #1
I want you to create a home page for a resturant for a food delivery system. Only setup the Home page and do not create a database or anything else. Only create components using bootstrap for a basic resturant page taht contains elements links for each of the required pages.

Prompt #2
Ok continuing with this, I want you to update the restaurants.tsx file to display the list of resturants as per the guidelines. No backend stuff but you can use the db.json as your database to be shown on the resturants page. Use the style in the style.md file as reference


Jamal's Prompts:

Prompt #1
Inspect the FoodieHub repository and its guidelines for a staged React and TypeScript login implementation. Do not change files before the plan is approved.

Prompt #2
Add the login User and AuthSession types, an AuthService interface selected through authService.ts, and a json-server mock service that looks up users by email, compares passwords, omits passwords from returned sessions, restores users from saved sessions, and distinguishes invalid credentials from network and server failures.

Prompt #3
Before Stage 3, move InvalidCredentialsError and AuthServiceError into services/authErrors.ts so the Spring Boot service can use them too, then run typecheck and build.

Prompt #4
Implement AuthProvider and useAuth with login, logout, safe localStorage session restoration, clearing a session when the service confirms it is invalid, and preserving it while treating the user as logged out if the service is unreachable.

Prompt #5
Build a controlled Bootstrap login form and update the Login page for return navigation. Trim email before validation and submission, disable submission while busy, show InvalidCredentialsError and AuthServiceError messages, and provide field validation and a general error fallback.

Prompt #6
Apply the style guide's warm gray to the Login description, add AuthProvider once, protect Cart and Checkout while authentication restores, retain the requested location when redirecting to Login, and update the Navbar for signed-in and signed-out states.

Prompt #7
Change the global page background to the style guide's warm off-white, remove the signed-in user name from the Navbar while keeping Logout, and record this update.

Prompt #2
Ok continuing with this, I want you to update the restaurants.tsx file to display the list of resturants as per the guidelines. No backend stuff but you can use the db.json as your database to be shown on the resturants page. Use the style in the style.md file as reference
Prompt #8
Set up Jest and React Testing Library for the authentication feature and add focused tests for the mock service, AuthContext, login form, protected redirects, and Navbar states.

Prompt #9
Move the auth feature test files into a shared frontend/src/tests directory, update their imports, and rerun the test suite.

Prompt #10
Add brief responsibility and rationale comments to the login feature files and tests, clarify React/TypeScript concepts, and correct any outdated comments without changing behavior or formatting.

Prompt #11
Expand comments to explain the purpose and behavior of each login feature function and test helper without changing implementation.

