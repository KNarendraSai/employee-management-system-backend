# Employee Management System Backend

## Overview

A secure Employee Management System backend built using **Node.js**, **Express.js**, and **MySQL**. The project provides REST APIs for employee registration, authentication, profile management, and CRUD operations.

## Features

- Employee Registration
- Employee Login
- JWT Authentication
- Password Hashing using bcrypt
- Employee Profile Management
- CRUD Operations
- MySQL Database Integration
- REST API Development
- API Testing using VS Code REST Client

## Technologies Used

- Node.js
- Express.js
- MySQL
- JWT
- bcrypt
- REST APIs

## Installation

Clone the repository:

```bash
git clone https://github.com/KNarendraSai/employee-management-system-backend.git
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node project.js
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /registration | Register Employee |
| POST | /login | Login Employee |
| GET | /profile | Get Employee Profile |
| PUT | /profile | Update Employee Profile |
| DELETE | /profile | Delete Employee |

