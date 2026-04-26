# User Management System

## Project Overview

This is a full-stack User Management System built using Node.js, Express, MySQL and React. The application allows users to add, view, update and delete user details through an interactive interface. This project was created to understand how the frontend, backend and database work together in a real-world application.

The User Management System is a way to learn about how different parts of an application work together. It is a system that allows users to manage user details. The User Management System is built using Node.js, Express, MySQL and React.

---

## Features

* Add users

* View all users in a table

* Edit existing user details

* Delete users

* Real-time updates without page reload using React

* API-based communication between the frontend and backend

The User Management System has features that make it easy to use. The User Management System allows users to add users view all users, edit user details and delete users. The User Management System also has real-time updates. Uses API-based communication.

---

## Tech Stack

### Frontend

* React is used for the UI

* JavaScript is used with the Fetch API

### Backend

* Node.js is used

* Express.js is used

### Database

* MySQL is used

The User Management System uses a tech stack. The frontend uses React and JavaScript. The backend uses Node.js and Express.js. The database uses MySQL.

---

## How It Works

1. The user enters data in the frontend using a React form

2. The data is sent to the backend using an API request

3. The backend processes the request using Express

4. The data is. Retrieved from the MySQL database

5. The response is sent back to the frontend

6. The UI updates using React

The User Management System works in a simple way. The user enters data the data is sent to the backend the backend processes the data and the data is. Retrieved from the database. The response is then sent back to the frontend and the UI updates automatically.

---

## Project Structure

```text

Stack/

│

├── backend/

│   └── index.js        # Express server & API

│

├── myapp/              # React App

│   └── src/

│       └── App.js

```

The User Management System has a simple project structure. The backend is in one folder. The frontend is in another folder.

---

## Installation & Setup

### 1. Clone the repository

```bash

git clone <your-repo-link>

```

To start you need to clone the repository. This will give you a copy of the User Management System code.

### 2. Setup Backend

```bash

cd backend

npm install

node index.js

```

Server runs on:

```

http://localhost:3000

```

Next you need to set up the backend. You do this by installing the packages and starting the server. The server will run on a port.

### 3. Setup Frontend

```bash

cd myapp

npm install

npm start

```

App runs on:

```

http://localhost:3001 (or 3000 if free)

```

Then you need to set up the frontend. You do this by installing the packages and starting the app. The app will run on a port.

---

## Database Setup

Create a database in MySQL:

```sql

CREATE DATABASE k;

USE k;

CREATE TABLE users (

id INT AUTO_INCREMENT PRIMARY KEY,

name VARCHAR(100)

age INT

);

```

The User Management System uses a MySQL database. You need to create a database and a table for the users.

---

## API Endpoints

| Method | Endpoint    | Description   |

| ------ | ----------- | ------------- |

POST   | /user       | Add new user  |

| GET    | /users      | Get all users |

| POST   | /update/:id Update user   |

| GET    | /delete/:id | Delete user   |

The User Management System has API endpoints. These endpoints allow you to add, view, update and delete users.

---

## Learning Outcomes

* Understood how APIs work

* Learned CRUD operations

* Connected the frontend with the backend

* MySQL with Node.js

* Built a full-stack application

The User Management System is a great way to learn about full-stack development. You can learn about APIs, CRUD operations and how to connect the frontend and backend.

---

## Future Improvements

* Add authentication (Login/Register)

* Improve UI with CSS/Bootstrap

* Add search and filtering

* Deploy the application online

There are ways to improve the User Management System. You can add authentication improve the UI add search and filtering and deploy the application online.

---

This project helped in understanding the flow of a full-stack application from user input to database storage and back, to the UI. The User Management System is an application that allows users to manage user details. The User Management System is built using Node.js, Express, MySQL and React.