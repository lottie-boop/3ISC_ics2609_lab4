Project Overview
This API is designed to:
-Provide secure user authentication and session management
-Allow users to Sign-Up, Login, Logout (with token revoking)
-Access protected endpoints using JSON Web Tokens(JWT)
-Store passwords securely using bcrypt hashing (to ensure sensitive information isn't stored in plain text)
-Explore SQL Join queries through protected report endpoints

The project uses the following:
-Node.js
-Express.js
-MySQL
-JWT
-bcryptjs
-uuid


Setup Steps
1. Use phpMyAdmin to create the lab_auth database and the tables.
2. Create 2 tables: users and revoked_tokens
3. Create a .env file
    DB_HOST=localhost
    DB_USER=root
    DB_PASS=secret
    DB_NAME=lab_auth_3isc
    DB_PORT=33061
    SERVER_PORT=3000
    JWT_SECRET=your_secret_string
    JWT_EXPIRES=1h
4. Install project dependencies:
    npm install express mysql2 dotenv cors bcryptjs jsonwebtoken uuid
    npm install -D nodemon


How to Run
1. Make sure MySQL is running
2. Open your terminal and run
npm run dev
You should see:
🚀 Server running on http://localhost:3000
✅ MySQL connected


Short explanation of each JOIN
1. INNER JOIN
- Returns only the rows where there is a match in both tables
- In this lab: Only users who have at least one role will appear.

2. LEFT JOIN
- Returns all rows from the left table, and the matching rows from the right table (if no match, the right-side columns become NULL)
- In this lab: Show all users, even if they don’t have a profile.

3. RIGHT JOIN
- Returns all rows from the right table, and the matching rows from the left table (if no match, the left-side columns become NULL)
In this lab: Show all roles, even if no user is assigned to them.

4. FULL OUTER JOIN (emulated with LEFT JOIN UNION RIGHT JOIN)
- Returns all rows from both tables. Matches where possible (if no match, missing side shows NULL)
- In this lab: See all users and all profiles, even if some users don’t have a profile or some profiles aren’t linked.

5. CROSS JOIN
- Returns the Cartesian product of both tables (every row of table A paired with every row of table B)
- In this lab: Show all possible combinations of users and roles.

6. SELF JOIN
- A table joined to itself (useful for hierarchical or relational data inside the same table)
- In this lab: Show which user referred another user.

7. LEFT JOIN + Subquery (Latest Login)
- Uses a subquery to find each user’s most recent login.
- Left join ensures all users are listed, even those with no login history.


List of Endpoints
1. AUTH ENDPOINTS
POST http://localhost:3000/api/auth/signup?Content-Type=application/json
- Sign-Up for New User
Sample POST (in the body raw JSON)
{
  "email": "user1@example.com",
  "password": "Pass@1234",
  "full_name": "User One",
  "role": "student"
}

POST http://localhost:3000/api/auth/login?Content-Type=application/json
- Login (to get Token)
{
  "email": "user1@example.com",
  "password": "Pass@1234"
}
- After a successful login, add the following script in Post-response (this will extract the JWT token from the response JSON and
store it in the token environment variable)
if (pm.response.code === 200) {
  const data = pm.response.json();
  pm.environment.set("token", data.token);
}

GET http://localhost:3000/api/profile
- Select Authorization, In Auth Type, select Bearer Token, In token add {{token}}
- Accessing token-protected file

POST http://localhost:3000/api/auth/logout
- Logout and Token revoking
- Select Authorization, In Auth Type, select Bearer Token, In token add {{token}}


2. REPORT ENDPOINTS(Protected)
Each requires a valid bearer token in the 'Authorization' header

GET http://localhost:3000/api/reports/users-with-roles
- Show users who have at least one role (INNER JOIN users & roles)

GET http://localhost:3000/api/reports/users-with-profiles
- Show all users, with profile info if present (LEFT JOIN users & profiles)

GET http://localhost:3000/api/reports/roles-right-join
- Show all roles, even if no users are assigned (RIGHT JOIN roles & users)

GET http://localhost:3000/api/reports/reports/profiles-full-outer
- Show all users and all profiles (FULL OUTER JOIN emulated with UNION)

GET http://localhost:3000/api/reports/user-role-combos
- Show every possible user × role combination (CROSS JOIN)

GET http://localhost:3000/api/reports/referrals
- Show referral relationships (who referred whom) (SELF JOIN on users)

GET http://localhost:3000/api/reports/latest-login
- Show the most recent login per user (LEFT JOIN + subquery)


