# Blood Management System

A web-based Blood Management System developed to simplify and manage blood donation activities, donor information, hospital records, blood requests, and blood distribution.

**Project Status:** In Progress

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication & Security
- JWT (JSON Web Token)
- bcrypt

## Features

- User Registration and Login
- JWT-based Authentication
- Donor Management (Add, View, Update, Delete)
- Hospital Management
- Blood Donation Management
- Blood Request Management
- Blood Distribution Management
- Role-based Authorization

## Project Structure

```text
Blood-Management-System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│
├── .gitignore
└── README.md
```

*Note: Project structure may vary depending on implementation.*

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the backend folder:

```bash
cd backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the backend folder and configure:

```env
PORT=50000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server:

```bash
npm start
```

## Future Improvements

- Complete frontend integration
- Blood stock management
- AI-powered chatbot assistance
- Improved user interface
- Additional testing and validation

## Project Status

This project is currently under development. More features and improvements will be added.

## Developed By

Champaneri Akshita

B.Tech Student | Aspiring Backend Developer