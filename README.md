 # 🌱 CropCare AI
## AI-Based Crop Disease Detection and Solution Recommendation System for Bangladeshi Farmers

**Course:** Software Development III  
**Course Code:** CSE-4104  
**Section:** 7G  
**Team:** CSE4104-[7G]-T[02]  
**Department:** Computer Science and Engineering  
**University:** Northern University of Business & Technology, Khulna

---

## 📖 Project Overview

CropCare AI is an AI-powered web application designed to help Bangladeshi farmers identify crop diseases and receive useful agricultural guidance.

Farmers can upload images of affected crop leaves. The integrated AI model analyzes the images and predicts possible crop diseases with confidence scores.

The system provides disease explanations, symptoms, possible causes, treatment recommendations, and preventive measures in both English and Bangla.

The platform includes separate interfaces for farmers and administrators. Farmers can manage their profiles, upload crop images, view prediction results, and access detection history. Administrators can manage users, crops, diseases, detection records, and agricultural guidance.

**Main Concept:**

`Disease → Explanation → Solution`

## 🎯 Project Objectives

- Develop an AI-based crop disease detection system.
- Provide a user-friendly platform for Bangladeshi farmers.
- Implement secure user registration and authentication.
- Manage crop and disease information.
- Provide agricultural guidance in English and Bangla.
- Allow farmers to upload crop images for disease detection.
- Display disease prediction results and confidence scores.
- Maintain detection history.
- Provide role-based access for Farmers and Administrators.
- Integrate AI-based prediction with the Django backend.

## ✨ Key Features

### 1. User Authentication and Management

- User registration and login.
- JWT-based authentication.
- Farmer, Expert, and Admin user roles.
- Protected routes.
- User profile management.
- Change password functionality.
- Forgot Password and Reset Password.
- Secure password hashing.

### 2. AI-Based Crop Disease Detection

- Crop leaf image upload.
- ONNX-based AI model integration.
- Automatic disease prediction.
- Prediction confidence score.
- Healthy leaf classification.
- Uncertain prediction handling.
- Model version tracking.
- Detection result storage.

### 3. Disease Information and Agricultural Guidance

- Crop and disease information.
- Disease explanations.
- Symptoms and possible causes.
- Treatment recommendations.
- Preventive measures.
- English and Bangla guidance.
- Admin guidance management.
- Guidance approval and verification workflow.

### 4. Farmer Dashboard

- Farmer dashboard overview.
- Crop information.
- Image upload.
- AI prediction results.
- Detection history.
- User profile management.

### 5. Admin Dashboard

- Dashboard statistics.
- User management.
- Crop management.
- Disease management.
- Disease guidance management.
- Detection record management.
- Guidance verification.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Django | Backend framework |
| Django REST Framework | REST API development |
| PostgreSQL | Database management |
| SimpleJWT | Authentication |
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| JavaScript | Frontend programming |
| Axios | API communication |
| React Router | Frontend routing |
| ONNX Runtime | AI model inference |
| MobileNetV2 | AI model architecture |
| OpenCV | Image processing |
| Pillow | Image handling |
| Postman | API testing |
| Git & GitHub | Version control |
| Visual Studio Code | Development environment |

## 🤖 AI Model Integration

The project integrates ONNX-based AI models with the Django backend.

The AI workflow includes:

1. Farmer uploads a crop leaf image.
2. Backend receives and validates the uploaded image.
3. Image preprocessing is performed.
4. Leaf detection and disease classification are performed using ONNX models.
5. The system predicts the possible disease category.
6. Prediction confidence is calculated.
7. Prediction status is determined.
8. Detection information is stored in the database.
9. The farmer receives the prediction result and related agricultural guidance.

### Model Information

- Model architecture: MobileNetV2-based models.
- Model format: ONNX.
- Input image size: 224 × 224.
- Image preprocessing: RGB image normalization.
- Model version tracking: `v2.0-onnx`.
- Leaf detection threshold: 0.80.
- Disease prediction threshold: 0.75.

### Prediction Status

The system supports different prediction outcomes:

- **Detected:** A disease is predicted with sufficient confidence.
- **Healthy:** The leaf is classified as healthy.
- **Uncertain:** Prediction confidence does not meet the required threshold.
- **Rejected:** The uploaded image does not pass image validation.

## 🗄️ Database Overview

The project uses PostgreSQL with Django ORM.

**Database Name:** `crop_disease_db_v2`

Main application tables:

| Table | Description |
|---|---|
| core_user | User account information |
| core_crop | Crop information |
| core_disease | Disease information |
| core_knowledgesource | Agricultural knowledge sources |
| core_diseaseguidance | Disease treatment and prevention guidance |
| core_detection | Uploaded images and detection records |
| core_systemsettings | System configuration |

The database also contains Django built-in and authentication-related tables.

## 🔗 Backend API Endpoints

The backend uses Django REST Framework.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register/` | User registration |
| POST | `/api/login/` | User login |
| POST | `/api/logout/` | User logout |
| POST | `/api/token/refresh/` | Refresh access token |
| POST | `/api/forgot-password/` | Request password reset |
| POST | `/api/reset-password/<uidb64>/<token>/` | Reset password |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profile/` | Retrieve user profile |
| PUT/PATCH | `/api/profile/` | Update user profile |
| POST | `/api/change-password/` | Change password |

### Farmer APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/crops/` | Retrieve crop information |
| GET | `/api/diseases/` | Retrieve disease information |
| GET | `/api/disease-guidance/` | Retrieve disease guidance |
| POST | `/api/detection/upload/` | Upload crop image and process detection |
| GET | `/api/detection/history/` | Retrieve personal detection history |

### Admin APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard/` | Admin dashboard statistics |
| GET | `/api/admin/users/` | Retrieve users |
| GET/POST | `/api/admin/crops/` | List and create crops |
| PUT/PATCH/DELETE | `/api/admin/crops/<pk>/` | Update or delete crops |
| GET/POST | `/api/admin/diseases/` | List and create diseases |
| PUT/PATCH/DELETE | `/api/admin/diseases/<pk>/` | Update or delete diseases |
| GET | `/api/admin/detections/` | Retrieve detection records |
| POST | `/api/admin/disease-guidance/<pk>/verify/` | Verify disease guidance |

**Local API Base URL:**

`http://127.0.0.1:8000/api/`

Some endpoints require JWT authentication and administrator permissions.

## 🔐 Authentication and Security

The application uses JSON Web Token (JWT) authentication through Django REST Framework SimpleJWT.

Security features include:

- Secure password hashing.
- JWT-based user authentication.
- Access and refresh tokens.
- Protected frontend routes.
- Role-based access control.
- Separate Farmer and Admin permissions.
- Farmer-specific detection history.
- Password reset token validation.
- Password validation during reset.
- Permission checks for administrator APIs.

## 🔑 Forgot Password and Reset Password

CropCare AI includes a Forgot Password and Reset Password feature.

The workflow is:

1. User opens the Forgot Password page.
2. User enters their registered email address.
3. Backend generates a secure password reset token.
4. A password reset link is generated.
5. User opens the reset link.
6. User enters a new password and confirms it.
7. Backend validates the reset token and password.
8. Password is updated successfully.
9. User can log in with the new password.

**Development Note:** Django Console Email Backend is currently used for local testing. Reset emails are displayed in the Django terminal. Gmail SMTP configuration is a future improvement for real email delivery.

## 🧪 API Testing and Validation

Postman is used to test backend APIs.

Testing includes:

- Successful user registration and login.
- Duplicate email validation.
- Invalid login credentials.
- User profile retrieval and updates.
- Password changes.
- Forgot Password and Reset Password.
- Crop and disease retrieval.
- Disease guidance retrieval.
- Crop image uploading.
- AI prediction responses.
- Detection history retrieval.
- Admin permission verification.
- Farmer access restrictions.
- Unverified guidance access restrictions.
- Logout and token handling.

## 📱 Frontend Pages

The React frontend contains the following major pages:

| Page | Description |
|---|---|
| Home | Project landing page |
| Login | User authentication |
| Register | New user registration |
| Forgot Password | Request password reset |
| Reset Password | Set a new password |
| Dashboard | Farmer dashboard |
| Upload | Crop image upload |
| Result | AI disease prediction result |
| History | Previous detection records |
| Profile | User profile management |
| Admin Dashboard | Administrator overview |
| Users Management | Manage user accounts |
| Crop Management | Manage crop information |
| Disease Management | Manage disease information |
| Disease Guidance Management | Manage agricultural guidance |
| Admin Detections | Manage detection records |
| Settings | Administrator settings |

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Reedee91/crop-disease-detection.git
```

### 2. Open the project directory

```bash
cd crop-disease-detection
```

### 3. Backend Setup

Open the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

At minimum, configure the Django secret key:

```env
DJANGO_SECRET_KEY=your_generated_secret_key
```

Also configure the required database credentials and other environment variables according to `backend/config/settings.py`.

**Important:** Never upload `.env` files, passwords, secret keys, or database credentials to GitHub.

### 5. Configure PostgreSQL

Create the PostgreSQL database:

```text
crop_disease_db_v2
```

Configure the database connection according to the backend settings.

### 6. Run Database Migrations

From the backend directory:

```bash
python manage.py migrate
```

### 7. Check Backend Configuration

```bash
python manage.py check
```

### 8. Start the Django Server

```bash
python manage.py runserver
```

Backend server:

`http://127.0.0.1:8000/`

### 9. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend development URL:

`http://localhost:5173/`

Make sure the backend server is running and the API base URL in `frontend/src/api/axios.js` is correctly configured.

## 📁 Project Structure

```text
crop-disease-detection/
│
├── ai_model/
│   ├── models/
│   │   ├── disease_model.onnx
│   │   └── leaf_detector.onnx
│   ├── class_names.json
│   ├── leaf_class_names.json
│   ├── image_validation.py
│   └── predict.py
│
├── backend/
│   ├── config/
│   ├── core/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── ai_service.py
│   │   └── password_reset_views.py
│   ├── media/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── LanguageContext.jsx
│   ├── package.json
│   └── index.html
│
├── documentation/
│
├── README.md
└── .gitignore
```

*Note: This is the main project structure. Some additional files and folders may exist in the repository.*

## 🚧 Current Development Progress

### Implemented Features

- Django backend configuration.
- PostgreSQL database integration.
- Database models and migrations.
- User registration and login.
- JWT authentication.
- User profile management.
- Farmer and Admin interfaces.
- Crop and disease APIs.
- Disease guidance APIs.
- ONNX model integration.
- Crop image upload and AI prediction workflow.
- Prediction confidence and status handling.
- Detection history.
- Admin management pages.
- English and Bangla guidance.
- Forgot Password and Reset Password.
- GitHub source code management.
- Frontend and backend API integration.

### Remaining Improvements

- Gmail SMTP configuration for real password reset email delivery.
- Additional responsive testing on desktop, tablet, and mobile.
- Additional end-to-end testing.
- Further agricultural expert verification of guidance.
- Final documentation and submission review.

## 🔮 Future Improvements

- Expand crop and disease datasets.
- Improve AI model accuracy using additional training data.
- Support more Bangladeshi crop varieties.
- Add more expert-verified agricultural recommendations.
- Improve mobile usability.
- Implement real email delivery.
- Optimize application performance and security.
- Deploy the system for practical use by farmers.

## 📚 Project Documentation

Project documentation includes:

- Database Design and ER Diagram.
- Backend Development Progress Report.
- Frontend Progress Report.
- API Documentation.
- Postman API Collection.
- UI Screenshots.
- Project Testing Results.

## 👥 Team Members

| Name | Student ID | Responsibility |
|---|---|---|
| Arnob Basak | 11230321491 | Team Leader & System Analysis |
| Sheikh Mofazzal Hossain | 11230321472 | Frontend Development & UI |
| Subaita Kamal Reedee | 11230321291 | Backend Development & Database Management |
| Zareen Tasnim Mou | 11230321289 | AI/ML Model Development & Image Processing |

**Team Name:** CSE4104-[7G]-T[02]  
**Team Size:** 4 Members

## 🎓 Course Information

**Course:** Software Development III  
**Course Code:** CSE-4104  
**Section:** 7G  
**Submitted To:** Md. Riaz Mahmud  
**Designation:** Assistant Professor  
**Department:** Computer Science and Engineering  
**University:** Northern University of Business & Technology, Khulna

---

## 🌱 Project Motto

**CropCare AI — Disease → Explanation → Solution**

Developed to support smarter crop disease identification and agricultural guidance for Bangladeshi farmers.

**GitHub Repository:**  
https://github.com/Reedee91/crop-disease-detection