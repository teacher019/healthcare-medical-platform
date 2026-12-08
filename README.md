# Healthcare Medical Platform

A full-stack healthcare management platform built with Django REST Framework and React. The project aims to provide an organized web-based system for managing healthcare-related information and services.

## Project Overview

Healthcare Medical Platform is developed with a modular backend architecture and a modern React frontend.

The backend provides REST API functionality, JWT-based authentication, and dedicated modules for different healthcare-related operations.

## Key Modules

- User Accounts
- Doctor Management
- Patient Management
- Appointment Management
- Medicine Management
- Prescription Management
- Healthcare Articles

## Technology Stack

### Backend
- Python
- Django 5.2.19
- Django REST Framework
- Simple JWT Authentication
- SQLite
- Django CORS Headers

### Frontend
- React 19
- React DOM 19
- React Router DOM 7
- Vite 8
- JavaScript (ES Modules)
- Oxlint

## Authentication

- Custom Django User Model
- JWT Authentication
- Authenticated-by-default REST API permissions

## Project Structure

```text
healthcare-medical-platform/
│
├── backend/
│   ├── apps/
│   │   ├── accounts/
│   │   ├── appointments/
│   │   ├── articles/
│   │   ├── doctors/
│   │   ├── medicines/
│   │   └── patients/
│   │   ├── prescriptions/
│   │
│   ├── config/
│   ├── website/
│   └── manage.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

## Development Status

Under active development.

## Author

**teacher019**

GitHub: https://github.com/teacher019
