 
from django.urls import path

from .views import (
    RegisterView,
    ProfileView,
    ChangePasswordView,
    CropListView,
    DiseaseListView,
    DiseaseGuidanceListView,
    DetectionUploadView,
    DetectionHistoryView,
    LogoutView,
    AdminDashboardView
)

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView
)


urlpatterns = [

    # Authentication APIs
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # User APIs
    path('profile/', ProfileView.as_view(), name='profile'),
    path(
        'change-password/',
        ChangePasswordView.as_view(),
        name='change_password'
    ),

    # Crop API
    path('crops/', CropListView.as_view(), name='crop_list'),

    # Disease API
    path('diseases/', DiseaseListView.as_view(), name='disease_list'),

    # Disease Guidance API
    path(
        'disease-guidance/',
        DiseaseGuidanceListView.as_view(),
        name='disease_guidance'
    ),

    # Detection Upload API
    path(
        'detection/upload/',
        DetectionUploadView.as_view(),
        name='detection_upload'
    ),

    # Detection History API
    path(
        'detection/history/',
        DetectionHistoryView.as_view(),
        name='detection_history'
    ),

    # Admin Dashboard API
    path(
        'admin/dashboard/',
        AdminDashboardView.as_view(),
        name='admin_dashboard'
    ),

]
