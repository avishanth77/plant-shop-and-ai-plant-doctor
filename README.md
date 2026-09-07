# Hari Plant Health & E-Commerce Platform

A full-stack plant e-commerce and AI-powered plant health diagnosis platform built with Django REST Framework and React (Vite).

---

## 🔑 Superuser Credentials (Django Admin)

| Role | Username | Password | Email | Admin URL |
| :--- | :--- | :--- | :--- | :--- |
| **Superuser (Admin)** | `admin` | `Admin@12345` | `admin@example.com` | [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/) |
| **Plant Admin** | `plantadmin` | `Admin@12345` | `plantadmin@gmail.com` | [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/) |

---

## 🚀 Running the Project

### 1. Backend (Django)
```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py runserver 127.0.0.1:8000
```
- Server: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- Admin Portal: [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/)

### 2. Frontend (React + Vite)
```powershell
cd frontend
npm run dev
```
- App URL: [http://localhost:5173](http://localhost:5173)
- Plant Doctor: [http://localhost:5173/doctor](http://localhost:5173/doctor)
