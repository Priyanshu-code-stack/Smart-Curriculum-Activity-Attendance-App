# Deployment Guide: GitHub + MongoDB Atlas + Render

This project is configured as a single Node.js web service. Render serves both the frontend and the API from the same deployment.

## 1. Prepare the Project

- Keep `.env` on your computer only. It is ignored by Git.
- Use `.env.example` as an environment variable template.
- Do not upload `node_modules/` or local MongoDB `data/` files.
- Use Node.js 20.19.0 or newer.
- Make sure all required dependencies are listed in `package.json`.

## 2. GitHub Repository

The project source code is maintained in GitHub.

Repository URL:

https://github.com/Priyanshu-code-stack/Smart-Curriculum-Activity-Attendance-App

For future code updates, open PowerShell in the project folder and run:

```bash
git add .
git status
git commit -m "Describe your changes"
git push
```

Before committing, confirm that `.env`, `node_modules/`, and `data/` are not included.

Never upload database credentials or private environment variables to GitHub.

## 3. Create a MongoDB Atlas Database

1. Visit https://www.mongodb.com/atlas/
2. Sign in or create an account.
3. Create a cluster using an available free/shared option.
4. Open Database Access and create a database user with a strong password.
5. Open Network Access and configure access for your Render service.
6. Select Connect → Drivers and copy the Node.js connection string.
7. Replace the username, password, and database name in the URI.
8. URL-encode special characters in the password if required.

Do not put your actual MongoDB connection string in source code or commit it to GitHub.

## 4. Create a Render Web Service

1. Visit https://render.com/
2. Sign in using GitHub.
3. Select New → Web Service.
4. Connect your GitHub account if prompted.
5. Select the `Smart-Curriculum-Activity-Attendance-App` repository.
6. Select the `main` branch.

Configure the following settings:

| Setting | Value |
|---|---|
| Runtime | Node |
| Branch | main |
| Root Directory | `web dev` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |

**Note:** The application files are currently inside the `web dev` directory, so use `web dev` as the Root Directory.

## 5. Configure Environment Variables

Add these environment variables in your Render service settings:

| Key | Value |
|---|---|
| NODE_ENV | production |
| MONGODB_URI | Your MongoDB Atlas connection string |

Render automatically provides the `PORT` environment variable.

Create the service and wait for the deployment to finish.

## 6. Verify the Live Application

Open the generated Render URL and check:

- Homepage and dashboard load successfully.
- Student records can be added, searched, edited, and deleted.
- Attendance can be marked.
- Duplicate attendance is prevented.
- Curriculum activities can be added and viewed.
- Dashboard and student summary reports load.
- Data remains available after refreshing the page.

Check the API health endpoint:

`https://YOUR-RENDER-URL/api/health`

## 7. Troubleshooting

Common deployment issues include:

- Incorrect MongoDB Atlas connection string.
- Incorrect database username or password.
- Atlas network access blocking the Render service.
- Missing environment variables.
- Build or startup command errors.

Check the Render service logs to identify deployment problems.

## 8. Security Notes

The current application does not implement user login, role-based access control, or API authorization.

- Use dummy/demo data for public deployment.
- Do not enter real or confidential student information.
- Use a strong database password.
- Restrict database user permissions.
- Implement authentication and authorization before using real student records.

---

## Deployment Platforms

- GitHub: https://github.com/
- MongoDB Atlas: https://www.mongodb.com/atlas/
- Render: https://render.com/

