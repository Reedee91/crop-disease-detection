# 🌱 AI-Based Crop Disease Detection and Solution Recommendation System

An AI-powered crop disease detection and solution recommendation platform designed to help Bangladeshi farmers identify crop diseases and access useful agricultural guidance.

**Course:** Software Development III (CSE-4104)  
**Section:** 7G  
**Team:** CSE4104-7G-T02  
**University:** Northern University of Business & Technology, Khulna

---

## 📌 Project Overview

Agriculture plays an important role in Bangladesh. Farmers often face difficulties identifying crop diseases at an early stage, which can lead to reduced crop production and financial losses.

Our project aims to develop a system where farmers can upload images of affected crop leaves. The proposed AI model will analyze the images and identify possible diseases. The system will then provide disease explanations, symptoms, causes, treatment recommendations, and preventive measures.

**Main Concept:**

`Disease → Explanation → Solution`

## 🎯 Project Objectives

- Develop an AI-based crop disease detection system.
- Provide a user-friendly platform for Bangladeshi farmers.
- Implement secure user registration and authentication.
- Manage crop and disease information.
- Provide agricultural guidance in English and Bangla.
- Allow users to upload crop images.
- Maintain detection history.
- Integrate AI-based prediction with the backend.

## ✨ Key Features

- User registration and login.
- JWT-based authentication.
- Farmer, Expert, and Admin user roles.
- User profile management.
- Crop and disease information.
- English and Bangla disease guidance.
- Crop leaf image upload.
- Detection history management.
- Secure password hashing.
- REST API integration.

**Development note:** Image uploading and detection history are implemented. Actual AI-based disease prediction is planned for the next development phase.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Django | Backend framework |
| Django REST Framework | REST API development |
| PostgreSQL | Database management |
| SimpleJWT | Authentication |
| Pillow | Image handling |
| OpenCV | Image processing |
| Postman | API testing |
| Git & GitHub | Version control |
| Visual Studio Code | Development environment |

## 🗄️ Database Overview

The project uses PostgreSQL with Django ORM.

**Database Name:** `crop_disease_db_v2`

There are 7 main application tables:

| Table | Description |
|---|---|
| core_user | User account information |
| core_crop | Crop information |
| core_disease | Disease information |
| core_knowledgesource | Agricultural knowledge sources |
| core_diseaseguidance | Disease treatment and prevention guidance |
| core_detection | Uploaded images and detection records |
| core_systemsettings | System configuration |

The database contains 18 tables in total, including Django built-in and JWT blacklist tables.

## 🔗 Backend API Endpoints

The backend uses Django REST Framework.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register/` | User registration |
| POST | `/api/login/` | User login |
| POST | `/api/logout/` | User logout |
| POST | `/api/token/refresh/` | Refresh access token |
| GET | `/api/profile/` | Retrieve user profile |
| PUT/PATCH | `/api/profile/` | Update user profile |
| POST | `/api/change-password/` | Change password |
| GET | `/api/crops/` | Retrieve crop list |
| GET | `/api/diseases/` | Retrieve disease list |
| GET | `/api/disease-guidance/` | Retrieve disease guidance |
| POST | `/api/detection/upload/` | Upload crop image |
| GET | `/api/detection/history/` | Retrieve detection history |

**API Base URL (Local Development):**

`http://127.0.0.1:8000/`

Some endpoints require JWT authentication.

## 🧪 API Testing

Postman is used to test the backend APIs.

Testing includes:

- Successful user registration and login.
- Duplicate email validation.
- Invalid login credentials.
- User profile retrieval and updates.
- Password changes.
- Crop and disease retrieval.
- Image uploading.
- Detection history retrieval.
- Logout and refresh-token blacklisting.

## ⚙️ Backend Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Reedee91/crop-disease-detection.git
```

### 2. Open the project directory

```bash
cd crop-disease-detection
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the environment

**Windows:**

```bash
venv\Scripts\activate
```

### 5. Install dependencies

If a `requirements.txt` file is available:

```bash
pip install -r requirements.txt
```

### 6. Configure PostgreSQL

Create and configure the database:

```text
crop_disease_db_v2
```

Set the database credentials and other required environment variables according to the backend configuration.

### 7. Run database migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 8. Start the development server

```bash
python manage.py runserver
```

Open:

`http://127.0.0.1:8000/`

**Note:** Run Django commands from the directory containing `manage.py`. Configure the database and environment variables before starting the server.

## 👥 Team Members

| Name | Student ID | Responsibility |
|---|---|---|
| Arnob Basak | 11230321491 | Team Leader & System Analysis |
| Sheikh Mofazzal Hossain | 11230321472 | Frontend Development & UI |
| Subaita Kamal Reedee | 11230321291 | Backend Development & Database Management |
| Zareen Tasnim Mou | 11230321289 | AI/ML Model Development & Image Processing |

## 🚧 Current Development Progress

**Completed:**
- Django backend configuration.
- PostgreSQL database implementation.
- Database models and migrations.
- User registration and login.
- JWT authentication.
- User profile management.
- Crop and disease APIs.
- Disease guidance API implementation.
- Crop image upload.
- Detection history.
- Postman API testing.

**In Progress / Planned:**
- AI model training and integration.
- Automatic disease prediction.
- Prediction confidence calculation.
- Adding verified agricultural guidance.
- Frontend-backend integration.
- End-to-end testing.

## 🔮 Future Improvements

- Integrate a trained AI crop disease detection model.
- Improve prediction accuracy.
- Expand crop and disease datasets.
- Add verified agricultural recommendations.
- Improve user experience.
- Optimize application performance and security.

## 📚 Project Documentation

The project documentation includes:

- Database Design and ER Diagram.
- Backend Development Progress Report.
- Postman API Collection.

## 👨‍🏫 Course Information

**Course:** Software Development III  
**Course Code:** CSE-4104  
**Section:** 7G  
**Submitted To:** Md. Riaz Mahmud  
**Department:** Computer Science and Engineering  
**University:** Northern University of Business & Technology, Khulna

---

⭐ Developed by **Team CSE4104-7G-T02**
