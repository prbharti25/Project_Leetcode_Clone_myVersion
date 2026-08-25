# LeetCode Clone

A full-stack LeetCode-inspired application built for practicing problem-solving workflows, authentication, APIs, databases, and modern React development.

## About This Project

This repository contains the frontend and backend development of a personal LeetCode clone. The project is organized as a progression of daily implementations, experiments, and final project snapshots.

## Repository Structure

```text
backend_Leetcode/
frontend_Leetcode/
zip_codes/
```

- **`backend_Leetcode`** contains the server-side application, API development, database integration, authentication, and backend progress by day.
- **`frontend_Leetcode`** contains the React user interface and frontend progress by day.
- **`zip_codes`** contains archived project snapshots and reference versions.

## Features Practiced

- User registration and authentication
- Problem browsing and problem details
- Solving and submitting coding problems
- REST API development
- Database modeling and persistence
- Password security and token-based authentication
- Frontend and backend integration
- Reusable React components
- State management and API handling
- Full-stack project organization

## Technologies

- JavaScript
- React
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- HTML and CSS

## Getting Started

Because this repository contains multiple daily versions, open the specific frontend or backend day you want to run.

### Backend

```bash
cd backend_Leetcode/<day-folder>
npm install
npm start
```

### Frontend

```bash
cd frontend_Leetcode/<day-folder>
npm install
npm run dev
```

The exact command can vary by lesson. Check the `package.json` in the selected folder for its available scripts.

## Environment Variables

Environment files are intentionally excluded from Git. Create a local `.env` file in the project folder where it is required and provide values such as:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_value
```

Use the variable names expected by the selected lesson. Never commit real passwords, tokens, database URLs, or API keys.

## Learning Goals

- Build a complete full-stack application step by step
- Connect React interfaces to backend APIs
- Design secure authentication workflows
- Work with databases and persistent application data
- Practice scalable project organization
- Understand the development process behind a production-style application

## Author

**Pushp Raj Bharti**

- GitHub: [@prbharti25](https://github.com/prbharti25)
