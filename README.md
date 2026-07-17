# CampusHub – University Event & Student Activity Management System

A complete beginner's guide to setting up, running, and testing this project from a completely empty computer. Follow the sections in order — don't skip ahead, especially for the database setup.

> 💡 **Tip:** Keep three things open while you work through this guide: a terminal, MySQL (Workbench or CLI), and this README.

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Prerequisites](#2-prerequisites)
3. [Clone the Project](#3-clone-the-project)
4. [Database Setup](#4-database-setup)
5. [Configure Spring Boot](#5-configure-spring-boot)
6. [Configure React](#6-configure-react)
7. [Running the Backend](#7-running-the-backend)
8. [Running the Frontend](#8-running-the-frontend)
9. [Testing the Application](#9-testing-the-application)
10. [API Testing (Postman)](#10-api-testing-postman)
11. [Common Errors and Fixes](#11-common-errors-and-fixes)
12. [Project Structure](#12-project-structure)
13. [Screenshots](#13-screenshots)
14. [Frequently Asked Questions](#14-frequently-asked-questions)
15. [Final Checklist](#15-final-checklist)

---

## 1. Project Overview

**CampusHub** is a university event and student activity management system. Students can register, browse clubs and events, sign up for events, receive announcements, and leave feedback. Admins can manage clubs, events, and announcements, and view attendance/feedback reports.

### Features
- 🔐 **User Management** – registration, login, JWT-based authentication, Student/Admin roles
- 🏛️ **Club Management** – create, edit, delete clubs; join clubs; view members
- 📅 **Event Management** – create, edit, delete events; categorize events; set venue/date/capacity
- 📝 **Registration Module** – register/cancel registration for events; mark attendance
- 📢 **Announcement Module** – publish announcements/news feed, optionally linked to an event
- ⭐ **Feedback & Reports** – submit event ratings and comments; view an analytics dashboard (registrations, attendance, average rating)

### Technologies Used

| Layer | Technology |
|---|---|
| Backend language | Java 17 |
| Backend framework | Spring Boot 3.3 (Web, Security, Data JPA, Validation) |
| Authentication | JWT (JSON Web Tokens) via `jjwt` |
| Database | MySQL |
| ORM | Hibernate (via Spring Data JPA) |
| Frontend | React 18 + React Router + Axios |
| Build tool (backend) | Maven |
| Package manager (frontend) | npm |
| Backend IDE | IntelliJ IDEA |
| Frontend IDE | VS Code (optional — IntelliJ works too) |
| Version control | Git |

---

## 2. Prerequisites

Install every tool below **before** touching the project. After each install, run the verification command in a terminal (Command Prompt, PowerShell, or macOS/Linux Terminal) to confirm it worked.

### 2.1 Java JDK
- **Required version:** JDK 17 or newer (the project targets Java 17)
- Download: [Eclipse Temurin JDK 17](https://adoptium.net/) (recommended) or Oracle JDK
- **Verify:**
  ```bash
  java -version
  ```
  Expected output (version may differ slightly):
  ```
  openjdk version "17.0.x" ...
  ```
- ⚠️ If it says `'java' is not recognized`, you need to add Java to your system `PATH` (the installer usually offers to do this — re-run the installer if needed).

### 2.2 IntelliJ IDEA
- Download: [IntelliJ IDEA Community Edition](https://www.jetbrains.com/idea/download/) (free, sufficient for this project)
- No command-line verification needed — just confirm it opens after installation.
- During first launch, install the **Spring Boot** and **Maven** plugins if prompted (Community Edition includes basic Spring support already).

### 2.3 Node.js & npm
- **Required version:** Node.js 18.x or newer (npm comes bundled with Node.js)
- Download: [nodejs.org](https://nodejs.org/) — pick the **LTS** version
- **Verify:**
  ```bash
  node -v
  npm -v
  ```
  Expected output:
  ```
  v18.x.x   (or higher)
  9.x.x     (or higher)
  ```

### 2.4 MySQL Server
- **Required version:** MySQL 8.x
- Download: [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) or install **MySQL Workbench** alongside it for a GUI
- During installation, set a **root password** and remember it — you'll need it later.
- **Verify:**
  ```bash
  mysql --version
  ```
  Expected output:
  ```
  mysql  Ver 8.x.x for ...
  ```
- **Verify the server is running:**
  ```bash
  mysql -u root -p
  ```
  Enter your password. If you see a `mysql>` prompt, the server is running. Type `exit;` to leave.

### 2.5 Git
- Download: [git-scm.com](https://git-scm.com/downloads)
- **Verify:**
  ```bash
  git --version
  ```
  Expected output:
  ```
  git version 2.x.x
  ```

### 2.6 Maven
- ✅ **You do NOT need to install Maven separately.** This project includes the **Maven Wrapper** (`mvnw` / `mvnw.cmd`), and IntelliJ has Maven built in. If you'd still like a standalone Maven install for command-line use outside IntelliJ, download it from [maven.apache.org](https://maven.apache.org/download.cgi) and verify with:
  ```bash
  mvn -version
  ```

> 📝 **Note:** All commands above should be run in a terminal window, not inside MySQL or any application.

---

## 3. Clone the Project

### 3.1 Clone using Git
Open a terminal in the folder where you want the project to live, then run:
```bash
git clone <your-repository-url>
cd campushub
```
You should now see two main folders: `backend/` and `frontend/` (plus `db/` and this `README.md`).

### 3.2 Open the backend in IntelliJ IDEA
1. Open IntelliJ IDEA.
2. Click **Open** (not "New Project").
3. Navigate to the cloned folder and select `campushub/backend`, then click **OK**.
4. Select **"Open as Project"** if prompted, choosing the `pom.xml` file if asked.
5. Wait for IntelliJ to download all Maven dependencies (bottom-right progress bar). This can take a few minutes the first time — you need an internet connection for this step.

### 3.3 Open the frontend in VS Code (or IntelliJ)
**Using VS Code:**
1. Open VS Code.
2. `File → Open Folder` → select `campushub/frontend`.
3. Optionally install the **ES7+ React/Redux/React-Native snippets** and **Prettier** extensions for a smoother experience.

**Using IntelliJ instead:**
1. `File → Open` → select `campushub/frontend` as a separate project (or open it in a new window).

> 💡 **Tip:** You can run the backend in IntelliJ and the frontend in VS Code at the same time — they're independent projects that just happen to live in the same repository.

---

## 4. Database Setup

### 4.1 Start MySQL
- **Windows:** MySQL usually runs as a Windows Service automatically after install. To check: open **Services** (search in Start Menu) and look for `MySQL80` — it should say "Running". If not, right-click → Start.
- **macOS:** If installed via Homebrew: `brew services start mysql`
- **Linux:** `sudo systemctl start mysql` (or `mysqld`)

### 4.2 Create the database
You have **two options** — pick one.

**Option A — Let Spring Boot create it automatically (recommended, easiest):**
Do nothing here. The backend's `application.properties` already includes `createDatabaseIfNotExist=true`, so the database and all tables will be created automatically the first time you start the backend (Section 7). Skip to Section 4.5 to just verify credentials.

**Option B — Create it manually first:**
Log into MySQL:
```bash
mysql -u root -p
```
Then run:
```sql
CREATE DATABASE IF NOT EXISTS campushub_db;
```
Verify it exists:
```sql
SHOW DATABASES;
```
You should see `campushub_db` in the list. Then `exit;`.

### 4.3 Import the SQL script (optional)
A reference SQL script is included at `db/schema.sql`. It creates the same tables Hibernate would create automatically — useful if you want to inspect the schema up front or prefer manual control.

**To import it:**
```bash
mysql -u root -p campushub_db < db/schema.sql
```
(Run this command from the root `campushub` folder, in a regular terminal — not inside the `mysql>` prompt.)

> ⚠️ **Warning:** If you use Option A (auto-create) above, you do **not** need to run this script — Hibernate will create the same tables for you the first time the backend starts. Only run this script if you specifically want to create the schema by hand.

### 4.4 Verify tables
Log back into MySQL and check:
```bash
mysql -u root -p
```
```sql
USE campushub_db;
SHOW TABLES;
```
Expected output (whether created by the script or by Hibernate):
```
+---------------------------+
| Tables_in_campushub_db    |
+---------------------------+
| announcements             |
| club_members               |
| clubs                      |
| event_registrations        |
| events                      |
| feedback                    |
| users                        |
+---------------------------+
```

### 4.5 Create an application user (optional, recommended for real projects)
Using the MySQL `root` user directly is fine for this student project, but for good practice you can create a dedicated database user instead:
```sql
CREATE USER 'campushub_user'@'localhost' IDENTIFIED BY 'campushub_pass';
GRANT ALL PRIVILEGES ON campushub_db.* TO 'campushub_user'@'localhost';
FLUSH PRIVILEGES;
```
If you do this, remember to use `campushub_user` / `campushub_pass` instead of `root` in Section 5 below.

---

## 5. Configure Spring Boot

Open `backend/src/main/resources/application.properties` in IntelliJ. Here is exactly what's already in the file, with an explanation of every line:

```properties
spring.application.name=campushub-backend

# ---------- MySQL ----------
spring.datasource.url=jdbc:mysql://localhost:3306/campushub_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# ---------- JPA / Hibernate ----------
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# ---------- Server ----------
server.port=8080

# ---------- JWT ----------
app.jwt.secret=CampusHubSuperSecretKeyForJwtSigningChangeThisInProduction123456
app.jwt.expiration-ms=86400000

# ---------- CORS ----------
app.cors.allowed-origins=http://localhost:3000
```

| Property | What it does |
|---|---|
| `spring.application.name` | Just a display name for the app in logs — safe to leave as is. |
| `spring.datasource.url` | The JDBC connection string: host `localhost`, port `3306` (MySQL's default), database name `campushub_db`. `createDatabaseIfNotExist=true` tells MySQL to auto-create the database if it's missing. `useSSL=false` disables SSL for local development. `serverTimezone=UTC` avoids timezone errors. |
| `spring.datasource.username` | Your MySQL username. **Change this** if you created a dedicated user in Section 4.5. |
| `spring.datasource.password` | Your MySQL password. **Change this to match your own MySQL root password**, or the dedicated user's password. |
| `spring.datasource.driver-class-name` | Tells Spring which JDBC driver class to load (already included via the `mysql-connector-j` Maven dependency). |
| `spring.jpa.hibernate.ddl-auto=update` | Hibernate will automatically create tables that don't exist and add missing columns, without deleting existing data. (Other options: `create` wipes and recreates every run, `validate` only checks the schema matches, `none` does nothing — `update` is the safest choice for development.) |
| `spring.jpa.show-sql=true` | Prints every SQL query Hibernate runs to the console — useful for debugging and for the viva. |
| `spring.jpa.properties.hibernate.format_sql=true` | Pretty-prints that SQL so it's readable instead of one long line. |
| `spring.jpa.properties.hibernate.dialect` | Tells Hibernate to generate MySQL-flavored SQL. |
| `server.port=8080` | The backend will be reachable at `http://localhost:8080`. Change this only if port 8080 is already used by something else on your machine. |
| `app.jwt.secret` | The secret key used to sign/verify JWT login tokens. For a class project this default is fine; never reuse it in a real production system. |
| `app.jwt.expiration-ms=86400000` | How long a login token stays valid, in milliseconds (86,400,000 ms = 24 hours). |
| `app.cors.allowed-origins` | Which frontend URL is allowed to call this backend. Must match wherever your React app runs (`http://localhost:3000` by default). |

> ✅ **The only lines you are likely to need to change** are `spring.datasource.username` and `spring.datasource.password` — set these to match your own MySQL login.

---

## 6. Configure React

### 6.1 Install dependencies
Open a terminal inside `campushub/frontend` and run:
```bash
npm install
```
This reads `package.json` and downloads all required packages (React, React Router, Axios, etc.) into a new `node_modules/` folder. This can take a couple of minutes the first time.

### 6.2 Environment variables (.env)
The frontend needs to know where your backend API lives. A template is already provided at `frontend/.env.example`:
```
REACT_APP_API_URL=http://localhost:8080/api
```
**Create your own `.env` file** by copying it:
```bash
cp .env.example .env
```
(On Windows, use `copy .env.example .env` in Command Prompt, or just duplicate the file manually and rename it.)

> 📝 **Note:** If you don't create a `.env` file at all, the app still works — `axiosConfig.js` already falls back to `http://localhost:8080/api` by default. The `.env` file is only necessary if you're running the backend on a different port or host.

### 6.3 Backend API URL
Every API call from React (login, fetching events, etc.) goes through `src/api/axiosConfig.js`, which reads `REACT_APP_API_URL` and attaches your JWT token automatically to each request. You don't need to edit this file unless your backend runs somewhere other than `localhost:8080`.

---

## 7. Running the Backend

### 7.1 Maven install (optional, but good practice)
From inside `backend/`, you can pre-download dependencies and compile without running the app:
```bash
mvn clean install
```
Expected ending:
```
[INFO] BUILD SUCCESS
[INFO] Total time:  XX.XXX s
```
If you see `BUILD FAILURE`, check the **Common Errors** section below.

### 7.2 Run using IntelliJ
1. In IntelliJ's project tree, navigate to `src/main/java/com/campushub/CampushubApplication.java`.
2. Click the green ▶️ **Run** arrow next to the `main` method (or right-click the file → **Run 'CampushubApplication'**).
3. Watch the **Run** panel at the bottom for the startup logs.

### 7.3 Run using the terminal
From inside `backend/`:
```bash
mvn spring-boot:run
```

### 7.4 Expected console output
When the backend starts successfully, you should see something like:
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/

...
Tomcat started on port(s): 8080 (http)
Started CampushubApplication in X.XXX seconds
```
The key line to look for is **`Tomcat started on port(s): 8080`** — this confirms the backend is live.

### 7.5 Verify the backend is running
Open a browser or use `curl`:
```bash
curl http://localhost:8080/api/events
```
Expected response (empty array if you have no events yet):
```json
[]
```
If you get a response (even an empty list) instead of a connection error, the backend is working correctly.

---

## 8. Running the Frontend

### 8.1 npm install
If you haven't already (Section 6.1):
```bash
cd frontend
npm install
```

### 8.2 npm start
```bash
npm start
```

### 8.3 Expected output
```
Compiled successfully!

You can now view campushub-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

webpack compiled successfully
```
Your default browser should automatically open the app. If it doesn't, open it manually.

### 8.4 Default URL
**http://localhost:3000**

> ⚠️ **Warning:** The frontend depends on the backend already running (Section 7). If you start the frontend first and the backend isn't up yet, pages that fetch data (like Events or Clubs) will simply show empty lists or a network error in the browser console — this is expected and will resolve itself once you start the backend.

---

## 9. Testing the Application

Follow this workflow in order, using the running app at `http://localhost:3000`, to confirm every module works end-to-end.

| Step | Action | Where | Expected Result |
|---|---|---|---|
| 1 | **Register a user** | Click "Register" in the navbar → fill in Full Name, Email, Password, (optional) Student Reg No → Submit | You're automatically logged in and redirected to the Dashboard. Your name and role (`STUDENT`) appear in the navbar. |
| 2 | **Login** | Log out, then click "Login" → enter the same email/password | You're redirected to the Dashboard again, session restored. |
| 3 | **Create a club** | Go to "Clubs" → "+ Create Club" → enter a name and description → Submit | You're redirected to the Clubs list and your new club appears as a card. |
| 4 | **Create an event** | Go to "Events" → "+ Create Event" → fill in title, category, venue, date/time, capacity, and (optionally) link it to the club you just created → Submit | You're redirected to the Events list and the new event appears with its category badge. |
| 5 | **Register for an event** | On the Events page, click "Register" on your event's card | An alert confirms "Registered successfully!". Check "My Registrations" in the navbar — the event now appears there with status `REGISTERED`. |
| 6 | **Publish an announcement** | Go to "Announcements" → "+ New Announcement" → fill in title/content, optionally link the event → Submit | You're redirected to the Announcements list and your announcement appears at the top. |
| 7 | **Submit feedback** | Go back to "Events", click "Feedback" on your event's card | The event's feedback page loads with an analytics panel at the top (registrations/attendance/avg rating) and a rating form below. |
| 8 | **Submit the rating** | Choose a star rating, add a comment → "Submit Feedback" | A green success message appears, and your feedback shows up in the "All Feedback" list below. |
| 9 | **View reports** | Still on the feedback page | The analytics panel numbers update — "Registrations" and "Feedback Submitted" should now be at least 1. |

> ✅ **Tip:** To fully test Admin-only actions (deleting clubs/events, managing users), promote your test account to `ADMIN` directly in the database:
> ```sql
> UPDATE users SET role = 'ADMIN' WHERE email = 'youremail@example.com';
> ```
> Then log out and log back in so the app picks up your new role (the role is embedded in the JWT token issued at login).

---

## 10. API Testing (Postman)

You can test every backend endpoint directly, without the React frontend, using [Postman](https://www.postman.com/downloads/).

### 10.1 Register
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/auth/register`
- **Body → raw → JSON:**
  ```json
  {
    "fullName": "Test Student",
    "email": "test@campus.edu",
    "password": "password123",
    "studentRegNo": "STU2026001"
  }
  ```
- **Sample response (200 OK):**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "userId": 1,
    "fullName": "Test Student",
    "email": "test@campus.edu",
    "role": "STUDENT"
  }
  ```
- **Copy the `token` value** — you'll need it for every request below.

### 10.2 Login
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/auth/login`
- **Body:**
  ```json
  {
    "email": "test@campus.edu",
    "password": "password123"
  }
  ```
- **Response:** same shape as Register above.

### 10.3 Authenticated (CRUD) requests
For any endpoint other than `/auth/**`, add this header in Postman:
| Key | Value |
|---|---|
| `Authorization` | `Bearer <paste your token here>` |

**Example — Create a club:**
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/clubs`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "name": "Robotics Club",
    "description": "Building robots and having fun."
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "id": 1,
    "name": "Robotics Club",
    "description": "Building robots and having fun.",
    "createdBy": { "id": 1, "fullName": "Test Student", ... },
    "createdAt": "2026-07-17T10:15:00"
  }
  ```

**Example — Get all events:**
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/events`
- **Headers:** none required (this endpoint is public)
- **Response:** `[]` or an array of event objects.

**Example — Register for an event:**
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/registrations/events/1`
- **Headers:** `Authorization: Bearer <token>`
- **Body:** none required.

> 💡 **Tip:** Create a Postman **Collection** with one folder per module (Auth, Clubs, Events, Registrations, Announcements, Feedback) and save your token as a Postman **environment variable** so you don't have to copy-paste it into every request.

---

## 11. Common Errors and Fixes

| Error | Likely Cause | Fix |
|---|---|---|
| `Communications link failure` / `Access denied for user 'root'@'localhost'` | MySQL isn't running, or wrong username/password in `application.properties` | Confirm MySQL is running (Section 4.1), then double-check `spring.datasource.username`/`password` match your actual MySQL login. |
| `Unknown database 'campushub_db'` | Database doesn't exist and auto-create failed | Manually create it: `CREATE DATABASE campushub_db;` (Section 4.2). |
| `Port 8080 was already in use` | Another process (or a previous run of the backend) is already using port 8080 | Either stop the other process, or change `server.port` in `application.properties` to something free, e.g. `8081` (remember to also update `REACT_APP_API_URL` in the frontend `.env` to match). |
| `Port 3000 is already in use. Would you like to run the app on another port instead?` | Another React app (or a previous `npm start`) is already running | Type `y` to use a different port, or close the other process. |
| `npm install` fails with permission errors | Global npm cache permission issues (common on macOS/Linux) | Try `npm cache clean --force` then `npm install` again, or use a Node version manager like `nvm` instead of a system-wide Node install. |
| `npm install` fails with `ERESOLVE` dependency conflicts | npm's newer dependency resolver is stricter about peer dependencies | Run `npm install --legacy-peer-deps`. |
| Maven build fails with `Non-resolvable parent POM` or dependency download errors | No internet connection, or a corporate/firewall proxy is blocking Maven Central | Check your internet connection; if behind a proxy, configure Maven's `settings.xml` with proxy details. |
| `BUILD FAILURE` mentioning Lombok / "cannot find symbol" for getters/setters | IntelliJ's annotation processing isn't enabled for Lombok | In IntelliJ: `Settings → Build, Execution, Deployment → Compiler → Annotation Processors` → check **"Enable annotation processing"**. Also ensure the Lombok plugin is installed (`Settings → Plugins`). |
| Browser console shows `Access to XMLHttpRequest ... has been blocked by CORS policy` | Frontend origin doesn't match `app.cors.allowed-origins` in the backend | Confirm the frontend really runs on `http://localhost:3000` and that `application.properties` has `app.cors.allowed-origins=http://localhost:3000`. Restart the backend after changing this. |
| API calls return `401 Unauthorized` right after login | Token wasn't attached, or expired, or you're calling a protected endpoint pre-login | Confirm you're logged in and `localStorage` has a `token` value (check DevTools → Application → Local Storage). Try logging out and back in. |
| API calls return `403 Forbidden` on delete/admin actions | Your account role is `STUDENT`, but the endpoint requires `ADMIN` | Promote your account to `ADMIN` in MySQL (Section 9 tip) and log in again. |
| React page is blank / white screen | A JavaScript error crashed the app | Open the browser DevTools console (F12) to see the actual error; usually a typo in a recent edit. Restart `npm start` after fixing. |
| `npm run build` fails | Syntax error somewhere in the code, or missing environment variable | Read the exact file/line in the error output; fix the code, or ensure `.env` exists if your build depends on it. |

---

## 12. Project Structure

```
campushub/
├── README.md                      # This guide
├── .gitignore                     # Files Git should ignore (node_modules, target, etc.)
├── db/
│   └── schema.sql                 # Optional manual DB schema (see Section 4.3)
│
├── backend/                       # Spring Boot application (Java)
│   ├── pom.xml                    # Maven build file — declares all backend dependencies
│   └── src/main/
│       ├── resources/
│       │   └── application.properties   # DB, JPA, server, JWT, CORS configuration
│       └── java/com/campushub/
│           ├── CampushubApplication.java   # Main entry point (starts the app)
│           ├── entity/             # JPA entities = database tables (User, Club, Event, ...)
│           ├── repository/         # Spring Data JPA interfaces (auto-generated DB queries)
│           ├── service/            # Business logic — one service class per module
│           ├── controller/         # REST API endpoints (@RestController classes)
│           ├── dto/                # Request/response data shapes used by controllers
│           ├── security/           # JWT generation/validation, Spring Security user loading
│           ├── config/             # SecurityConfig — auth rules, CORS, password encoding
│           └── exception/          # Centralized error handling (404s, validation errors, etc.)
│
└── frontend/                       # React application (JavaScript)
    ├── package.json                # npm dependencies and scripts (start/build/test)
    ├── .env.example                # Template for REACT_APP_API_URL
    ├── public/
    │   └── index.html              # The single HTML page React mounts into
    └── src/
        ├── index.js                # React entry point
        ├── index.css               # Global styles
        ├── App.js                  # All page routes are wired together here
        ├── api/
        │   └── axiosConfig.js      # Axios instance that auto-attaches your JWT token
        ├── context/
        │   └── AuthContext.js      # Global login state (current user, login/register/logout)
        ├── components/
        │   ├── Navbar.js           # Top navigation bar
        │   └── PrivateRoute.js     # Blocks pages that require login (and optionally admin)
        └── pages/
            ├── Dashboard.js        # Home page — recent events & announcements
            ├── Login.js / Register.js
            ├── clubs/              # Club list + create/edit form
            ├── events/             # Event list + create/edit form
            ├── registrations/      # "My Registrations" page
            ├── announcements/      # Announcement list + create form
            └── feedback/           # Feedback form + analytics report
```

**Rule of thumb:** for any backend feature, trace it as `entity → repository → service → controller`. For any frontend feature, trace it as `pages/<module>/*.js` calling `api/axiosConfig.js`, wired into routes in `App.js`.

---

## 13. Screenshots

*(Add your own screenshots here once the app is running — this section is a placeholder for your final submission/report.)*

**Login Page**
`[ insert screenshot here ]`

**Dashboard**
`[ insert screenshot here ]`

**Clubs Page**
`[ insert screenshot here ]`

**Events Page**
`[ insert screenshot here ]`

**Feedback / Reports Page**
`[ insert screenshot here ]`

---

## 14. Frequently Asked Questions

**Q: Do I need to create the database tables manually?**
A: No. As long as MySQL is running and your credentials in `application.properties` are correct, Hibernate creates every table automatically the first time the backend starts. `db/schema.sql` is only there if you prefer to do it by hand.

**Q: I changed an entity (added a new field) — do I need to drop the database?**
A: Not usually. `spring.jpa.hibernate.ddl-auto=update` will add new columns automatically. It will **not** remove columns you deleted from an entity or rename existing ones cleanly — for those situations, it's simplest to drop and let Hibernate recreate the affected table during development (you will lose that table's data).

**Q: Can I run the backend and frontend on different ports?**
A: Yes. Change `server.port` in `application.properties` for the backend, and update `REACT_APP_API_URL` in the frontend's `.env` to match. Also update `app.cors.allowed-origins` in `application.properties` if the frontend's port changes.

**Q: Why does the app log me out automatically after a while?**
A: Your JWT token expires after 24 hours by default (`app.jwt.expiration-ms=86400000`). Just log in again. You can increase this value for convenience during development.

**Q: How do I make my account an Admin?**
A: Register normally (this always creates a `STUDENT` account), then run this SQL and log in again:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'your-email@example.com';
```

**Q: The Events/Clubs page shows nothing even though I created some — why?**
A: Almost always either (1) the backend isn't running, or (2) the frontend can't reach it due to a wrong `REACT_APP_API_URL` or a CORS mismatch. Check the browser console (F12) for the actual network error first.

**Q: Can I use MongoDB or PostgreSQL instead of MySQL?**
A: The project guidelines allow any database, but this specific codebase is wired for MySQL (via `mysql-connector-j` and MySQL-specific JPA dialect). Switching databases would require changing the Maven dependency, the JDBC URL, and the Hibernate dialect.

**Q: Do I need Postman, or is the React app enough?**
A: The React app is enough to demonstrate the full working system. Postman is useful for the viva if you're asked to show the raw API responses, or for debugging a specific endpoint in isolation.

**Q: Where do I add my own module-specific logic (e.g. extra validation)?**
A: Business rules live in the `service/` classes (backend). Never put business logic directly in `controller/` classes — controllers should only route ­requests to a service.

---

## 15. Final Checklist

Work through this list before you consider the project "fully set up":

- [ ] `java -version` shows JDK 17+
- [ ] `node -v` and `npm -v` both return version numbers
- [ ] `mysql --version` works, and you can log in with `mysql -u root -p`
- [ ] `git --version` works and the repository is cloned locally
- [ ] MySQL server is running (checked via Services / `brew services list` / `systemctl status mysql`)
- [ ] `application.properties` has the correct MySQL username and password for your machine
- [ ] Backend starts with no errors and logs `Tomcat started on port(s): 8080`
- [ ] `curl http://localhost:8080/api/events` (or a browser visit) returns `[]` or a JSON array, not a connection error
- [ ] `frontend/.env` exists (or you're relying on the built-in default) pointing at `http://localhost:8080/api`
- [ ] `npm install` completed with no errors inside `frontend/`
- [ ] `npm start` opens the app automatically at `http://localhost:3000`
- [ ] You can register a new account and see your name appear in the navbar
- [ ] You can create a club, create an event, register for it, post an announcement, and submit feedback — all without errors
- [ ] The Feedback page's analytics panel shows correct counts after you submit test data
- [ ] You've promoted at least one test account to `ADMIN` and confirmed delete/admin buttons appear and work
- [ ] `db/schema.sql` tables match what actually exists in `campushub_db` (`SHOW TABLES;`)
- [ ] You've committed and pushed the project to GitHub with incremental commits (not a single final upload), per the project guidelines

Once every box is checked, your CampusHub environment is fully configured and verified end-to-end. 🎉
