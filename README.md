# Team Task Manager (Full-Stack)

A modern, full-stack task management application with role-based access control, built using Spring Boot, React, and MySQL/H2.

## 🚀 Key Features
- **Authentication**: Secure Signup/Login with JWT.
- **Role-Based Access**: `Admin` and `Member` roles.
  - Admins can create projects and assign tasks.
  - Members can view projects and update their assigned task statuses.
- **Project & Team Management**: Group tasks by project.
- **Dashboard**: Track tasks status (To Do, In Progress, Done) visually.
- **Premium Design**: Dark mode interface with glassmorphism effects.

## 🛠 Tech Stack
- **Frontend**: React, Vite, React Router, Vanilla CSS, Lucide Icons.
- **Backend**: Java 17, Spring Boot 4, Spring Security, Spring Data JPA.
- **Database**: H2 (Local Development), MySQL (Production).

## 🏃‍♂️ Running Locally

1. **Prerequisites**: Ensure you have Java 17+ and Node.js installed.
2. **Build the Application**:
   Run the deployment script to build the frontend and backend together:
   ```bash
   bash build.sh
   ```
   *(On Windows without bash, simply build the React app with `npm run build`, copy the `dist` folder to `backend/src/main/resources/static`, and then run the backend `mvnw clean package`).*

3. **Start the App**:
   ```bash
   cd backend
   java -jar target/backend-0.0.1-SNAPSHOT.jar
   ```
   The application will run on **http://localhost:8081**.

## 🌐 Deploying to Railway (Mandatory Assignment Step)

Deploying this application to Railway is completely automated.

1. **Push to GitHub**: Commit all files and push this repository to your GitHub account.
2. **Create Railway Project**:
   - Go to [Railway](https://railway.app/).
   - Click "New Project" -> "Deploy from GitHub repo" and select your repository.
3. **Add MySQL**:
   - In your Railway project, click `+ New` -> `Database` -> `Add MySQL`.
4. **Environment Variables**:
   Railway automatically links the MySQL database to your application using the `DATABASE_URL`, `MYSQLUSER`, and `MYSQLPASSWORD` variables. The application will automatically switch to the production MySQL profile!

## 📸 Demo
Check out the provided demo video demonstrating the core flow!
