 
# AI-Based Crop Disease Detection and Solution Recommendation System for Bangladeshi Farmers

## Project Information

**Course Code:** CSE4104  
**Team ID:** CSE4104-7G-T02  
**Department:** Computer Science and Engineering  
**University:** Northern University of Business and Technology, Khulna

## Project Overview

The AI-Based Crop Disease Detection and Solution Recommendation System is designed to help Bangladeshi farmers identify crop diseases using images of affected plant leaves.

Users will be able to upload crop images, and the AI model will analyze the images to predict possible diseases and provide confidence scores.

The system will also provide disease explanations, causes, treatment recommendations, and prevention methods using a verified agricultural knowledge base.

Our main goal is to make crop disease identification easier and more accessible for farmers.

## Project Objectives

- Detect crop diseases using AI and image processing.
- Allow farmers to upload crop leaf images.
- Display predicted disease names and confidence scores.
- Provide disease explanations and treatment guidance.
- Maintain users' disease detection history.
- Provide a simple and user-friendly interface.

## Main Features

### User Features
- User Registration and Login
- User Profile Management
- Farmer Dashboard
- Crop Information
- Upload Crop Images
- AI-Based Disease Detection
- Disease Prediction with Confidence Score
- Treatment and Prevention Recommendations
- Detection History

### Admin Features
- Admin Login
- User Management
- Crop Management
- Disease Information Management
- Treatment and Prevention Management
- System Monitoring

### Expert Features
- Review Disease Information
- Verify Treatment Recommendations
- Update Agricultural Knowledge

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js (Vite) |
| Backend | Python Django |
| API Development | Django REST Framework |
| Database | PostgreSQL |
| Authentication | JWT |
| Password Security | Django Password Hashing |
| AI Model | CNN / MobileNetV2 |
| Image Processing | OpenCV, Pillow |
| AI Content Support | Gemini API (Optional) |
| API Testing | Postman |
| Version Control | Git and GitHub |
| Deployment | Vercel and Render |

## Backend Development

The backend is being developed using Django and Django REST Framework.

The backend will handle:
- User registration and authentication
- User profile management
- Crop and disease information
- Image upload requests
- Detection history
- Treatment and prevention information
- Database communication
- API request validation and error handling

## Database Design

The system will use PostgreSQL as its relational database.

The planned database models include:

| Model | Description |
|---|---|
| User | Stores user information and roles |
| Crop | Stores crop details |
| Disease | Stores disease information |
| DiseaseGuidance | Stores treatment and prevention information |
| DetectionHistory | Stores uploaded images and prediction results |
| ExpertVerification | Stores expert verification information |

The final database structure will follow the approved ER Diagram and System Design.

## Authentication System

The authentication system will include:

- User Registration
- User Login
- Secure Password Hashing
- JWT Authentication
- User Role Management
- Protected API Endpoints
- Logout and Token Management

## API Development

The following APIs are planned for the system.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register/` | Register a new user |
| POST | `/api/login/` | User login |
| POST | `/api/logout/` | User logout |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profile/` | View user profile |
| PUT | `/api/profile/` | Update user profile |

### Crop and Disease APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/crops/` | Get crop list |
| GET | `/api/diseases/` | Get disease list |
| GET | `/api/diseases/<id>/` | Get disease details |

### Detection APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/detection/` | Submit crop image for detection |
| GET | `/api/detection/history/` | View detection history |

**Note:** These are planned API endpoints. Their implementation and testing status will be updated as development progresses.

## Backend Project Structure

```text
crop-disease-detection/
│
├── frontend/
│
├── backend/
│   ├── config/
│   ├── accounts/
│   ├── crops/
│   ├── diseases/
│   ├── detection/
│   ├── manage.py
│   └── requirements.txt
│
├── database/
│
├── ai_model/
│
├── documentation/
│
├── postman/
│
├── design/
│
├── README.md
└── .gitignore
```

## Backend Setup Instructions

### Prerequisites

Install the following tools:

- Python
- PostgreSQL
- Visual Studio Code
- Git
- Postman

### Step 1: Clone the Repository

```bash
git clone https://github.com/Reedee91/crop-disease-detection.git
```

### Step 2: Open the Project

```bash
cd crop-disease-detection
```

### Step 3: Navigate to Backend

```bash
cd backend
```

### Step 4: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 5: Activate Virtual Environment

For Windows:

```bash
venv\Scripts\activate
```

### Step 6: Install Dependencies

After creating the backend requirements.txt file:

```bash
pip install -r requirements.txt
```

### Step 7: Run Database Migrations

After configuring PostgreSQL and creating the Django models:

```bash
python manage.py makemigrations
python manage.py migrate
```

### Step 8: Start the Development Server

```bash
python manage.py runserver
```

The backend development server will run at:

http://127.0.0.1:8000/

**Note:** These instructions describe the planned setup. They will work after the corresponding backend files, dependencies, and database configuration have been created.

## API Testing

Postman will be used to test the backend APIs.

Testing will include:

- User Registration
- User Login
- Authentication
- Profile Management
- Crop and Disease Information
- Image Upload
- Detection History
- Invalid Request Handling

## Development Roadmap

| Phase | Development Tasks |
|---|---|
| Phase 1 | Project Proposal and SRS |
| Phase 2 | System Design and Architecture |
| Phase 3 | UI/UX Design |
| Phase 4 | Backend and Database Implementation |
| Phase 5 | Frontend Development |
| Phase 6 | AI Model Development and Integration |
| Phase 7 | Testing and Debugging |
| Phase 8 | Deployment and Final Documentation |

## Team Information

| Name | Student ID | Role | GitHub |
|---|---|---|---|
| Arnob Basak (Leader) | 11230321491 | Team Coordination and System Analysis | [Basak725](https://github.com/Basak725) |
| Sheikh Mofazzal Hossain | 11230321472 | Frontend Development and UI Design | [SMHthree1](https://github.com/SMHthree1) |
| Subaita Kamal Reedee | 11230321291 | Backend Development and Database | [Reedee91](https://github.com/Reedee91) |
| Zareen Tasnim Mou | 11230321289 | AI/ML and Image Processing | [mou-1703](https://github.com/mou-1703) |

## Current Development Progress

| Task | Status |
|---|---|
| Project Proposal | Completed |
| SRS Documentation | Completed |
| System Design | Completed |
| UI/UX Design | Completed / In Progress |
| Backend Environment Setup | Planned |
| PostgreSQL Database Setup | Planned |
| Authentication APIs | Planned |
| Core API Development | Planned |
| API Testing | Planned |
| Frontend Integration | Upcoming |
| AI Model Integration | Upcoming |
| Deployment | Upcoming |

*Development statuses will be updated according to actual implementation progress.*

## Future Improvements

- Support for additional crop types.
- Improved disease prediction accuracy.
- Bangla and English language support.
- Expert consultation features.
- Mobile-friendly responsive interface.

## Project Repository

GitHub Repository:

https://github.com/Reedee91/crop-disease-detection

## Submitted To

**Md. Riaz Mahmud**  
Assistant Professor  
Department of Computer Science and Engineering  
Northern University of Business and Technology, Khulna
