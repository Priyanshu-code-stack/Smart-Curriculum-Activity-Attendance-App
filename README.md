# Smart Curriculum Activity & Attendance App

A web-based application to manage student profiles, curriculum activities, daily attendance, and student-wise attendance reports.

## 🚀 Project Overview

The **Smart Curriculum Activity & Attendance App** is designed to simplify the management of student records, academic activities, attendance tracking, and reporting through a centralized web application.

The application provides an organized way to maintain student information, record daily attendance, manage curriculum activities, and generate student-wise attendance reports.


## 🌐 Live Demo

The application is successfully deployed and available online.

**Live Website:**  
[Smart Curriculum Activity & Attendance App](https://smart-curriculum-attendance-app-1-ndb7.onrender.com/)



## 📸 Application Screenshots

### Dashboard

<img width="1520" height="862" alt="Screenshot 2026-12-01 141840" src="https://github.com/user-attachments/assets/f9dc752e-8480-425f-980b-fda3841cd7a4" />




## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Development Tools | VS Code, npm, Git, GitHub |

## ✨ Key Features

- Student profile management
- Curriculum activity management
- Daily attendance tracking
- Student-wise attendance reports
- REST API endpoints
- MongoDB database integration
- Responsive web interface

## 📋 Requirements

- Node.js 20.19.0 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Priyanshu-code-stack/Smart-Curriculum-Activity-Attendance-App.git
```

### 2. Open the application folder

```bash
cd Smart-Curriculum-Activity-Attendance-App
cd "web dev"
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a local `.env` file inside the `web dev` folder.

Configure the MongoDB connection using the `MONGODB_URI` variable. Keep your actual database credentials private.

### 5. Start the application

```bash
npm start
```

Open the application in your browser:

http://localhost:5000

### 6. Run API tests

With MongoDB configured and running:

```bash
npm test
```

## ☁️ Deployment Guide: GitHub + MongoDB Atlas + Render

This project is configured as a single Node.js web service. Render serves both the frontend and the API from the same deployment.

### 1. Prepare the Project

Before deployment:

- Keep `.env` on your local computer only.
- Use `.env.example` as an environment variable template.
- Do not upload `node_modules/` or local MongoDB `data/` files.
- Use Node.js version 20.19.0 or newer.

### 2. GitHub Repository

The project source code is maintained in GitHub.

For future code updates, use:

```bash
git add .
git status
git commit -m "Describe your changes"
git push
```

Before committing, verify that `.env`, `node_modules/`, and `data/` are not included.

Never commit database credentials or private environment variables.

### 3. Create a MongoDB Atlas Database

1. Visit [MongoDB Atlas](https://www.mongodb.com/atlas/).
2. Create an account or sign in.
3. Create a cluster using an available free/shared option.
4. Open **Database Access** and create a database user with a strong password.
5. Open **Network Access** and configure access for your Render service.
6. Select **Connect → Drivers** and copy the Node.js connection string.
7. Replace the username, password, and database name in the connection string.

URL-encode special characters in the password.

Do not place your MongoDB connection string in source code or upload it to GitHub.

### 4. Create a Render Web Service

1. Visit [Render](https://render.com/).
2. Sign in and select **New → Web Service**.
3. Connect your GitHub account if prompted.
4. Select the existing `Smart-Curriculum-Activity-Attendance-App` repository.

Configure the following settings:

| Setting | Value |
|---|---|
| Runtime | Node |
| Branch | main |
| Root Directory | `web dev` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |

**Note:** The application currently resides inside the `web dev` directory, so use that as the Root Directory.

### 5. Configure Environment Variables

Add these variables in your Render service settings:

| Key | Value |
|---|---|
| NODE_ENV | production |
| MONGODB_URI | Your MongoDB Atlas connection string |

Render automatically supplies the `PORT` environment variable.

Create the service and wait for the first deployment to finish.

### 6. Verify the Live Application

After deployment, open the generated Render URL.

Check the following:

- Homepage and dashboard load successfully.
- Student records can be added, searched, edited, and deleted.
- Attendance can be marked.
- Duplicate attendance is prevented.
- Curriculum activities can be added and viewed.
- Dashboard and student summary reports load.
- Data remains available after refreshing the page.

You can also check the API health endpoint:

`https://YOUR-RENDER-URL/api/health`

### 7. Troubleshooting

Common deployment issues include:

- Incorrect MongoDB Atlas connection string.
- Incorrect database username or password.
- MongoDB Atlas network access blocking the Render service.
- Missing environment variables.
- Build or startup command errors.

Check the Render service logs to identify deployment problems.

### 🔐 Security Limitations

The current application does not implement user login, role-based access control, or API authorization.

Therefore:

- Use dummy/demo data for public deployment.
- Do not enter real or confidential student information.
- Implement authentication and authorization before using the application with real student records.
- Use a strong database password and restrict database permissions.

---

**Deployment Platforms:**

- [GitHub](https://github.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Render](https://render.com/)



## 📁 Project Structure

```text
Smart-Curriculum-Activity-Attendance-App/
│
├── README.md
│
└── web dev/
    ├── config/
    │   └── db.js
    ├── models/
    ├── public/
    ├── routes/
    ├── package.json
    ├── package-lock.json
    ├── server.js
    ├── test-api.js
    ├── Architecture.md
    ├── Design.md
    ├── PRD.md
    ├── Phases.md
    ├── Rules.md
    └── VIVA_GUIDE.md
```

## 🔐 Security Notes

- Never upload your actual `.env` file.
- Never expose database credentials or API secrets.
- Local database files and dependencies are excluded through `.gitignore`.
- The application should use dummy student data for public demonstrations until proper authentication and authorization are implemented.

## 👨‍💻 Developer

**Priyanshu**

GitHub: [Priyanshu-code-stack](https://github.com/Priyanshu-code-stack)

---

⭐ If you find this project useful, consider giving the repository a star!
