# Personal Expense Tracker

A modern, full-stack MERN (MongoDB, Express, React, Node.js) web application to track your personal finances, featuring a beautifully designed UI using Tailwind CSS.

## Features

- **User Authentication**: Secure signup and login using JWT and bcrypt.
- **Dashboard**: A comprehensive summary showing total balance, total income, and total expenses.
- **Transaction Management**: Add, view, and delete income and expense transactions.
- **Responsive Design**: Premium glassmorphism UI that looks great on any device.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or a cloud URI)

## Project Structure

- `/backend`: Node.js, Express, and MongoDB REST API
- `/frontend`: React (Vite) application styled with Tailwind CSS

## Setup Instructions

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/expensetracker
   JWT_SECRET=supersecretjwtkey12345
   ```
   *Note: If you are using MongoDB Atlas or another database URI, replace `MONGO_URI` accordingly.*

4. Start the backend server:
   ```bash
   npm start
   ```
   *(If you prefer auto-restart during development, use `npm run dev` if configured, or `node server.js`)*

### 2. Frontend Setup

1. Open a new terminal window and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Once both servers are running, open your browser and go to the frontend URL (typically `http://localhost:5173`).
2. Create a new account using the **Sign Up** page.
3. Add your income and expenses to track your balance!

## Built With

- **MongoDB / Mongoose**: Database
- **Express.js / Node.js**: Backend API
- **React (Vite)**: Frontend Framework
- **Tailwind CSS**: Styling and UI Components
- **Lucide React**: Icons
