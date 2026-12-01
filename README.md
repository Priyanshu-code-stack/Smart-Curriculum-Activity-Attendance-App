# Smart Curriculum Activity & Attendance App

A web-based application to manage student profiles, curriculum activities, daily attendance, and student-wise attendance reports.

## 🚀 Project Overview

The **Smart Curriculum Activity & Attendance App** is designed to simplify the management of student records, academic activities, attendance tracking, and reporting through a centralized web application.

The application provides an organized way to maintain student information, record daily attendance, manage curriculum activities, and generate student-wise attendance reports.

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
git clone https://github.com/Priy anshu-code-stack/Smart-Curriculum-Activity-Attendance-App.git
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
