 
from django.urls import path

from .views import (
    RegisterView,
    ProfileView,
    ChangePasswordView,
    CropListView,
    DiseaseListView,
    DiseaseGuidanceListView,
    AdminDiseaseGuidanceVerifyView,
    DetectionUploadView,
    DetectionHistoryView,
    LogoutView,

    # Admin APIs
    AdminDashboardView,
    AdminUserListView,
    AdminCropListCreateView,
    AdminCropDetailView,
    AdminDiseaseListCreateView,
    AdminDiseaseDetailView,
    AdminDetectionListView,
)

from .password_reset_views import (
    ForgotPasswordAPIView,
    ResetPasswordAPIView,
)

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


urlpatterns = [

    # Authentication APIs
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Forgot Password APIs
    path(
        'forgot-password/',
        ForgotPasswordAPIView.as_view(),
        name='forgot_password'
    ),
    path(
        'reset-password/<uidb64>/<token>/',
        ResetPasswordAPIView.as_view(),
        name='reset_password'
    ),

    # User APIs
    path('profile/', ProfileView.as_view(), name='profile'),
    path('change-password/', ChangePasswordView.as_view(), name='change_password'),

    # Farmer Crop API
    path('crops/', CropListView.as_view(), name='crop_list'),

    # Disease API
    path('diseases/', DiseaseListView.as_view(), name='disease_list'),

    # Disease Guidance API
    path(
        'disease-guidance/',
        DiseaseGuidanceListView.as_view(),
        name='disease_guidance'
    ),

    # Admin Disease Guidance Verification API
    path(
        'admin/disease-guidance/<int:pk>/verify/',
        AdminDiseaseGuidanceVerifyView.as_view(),
        name='admin_disease_guidance_verify'
    ),

    # Farmer Detection APIs
    path(
        'detection/upload/',
        DetectionUploadView.as_view(),
        name='detection_upload'
    ),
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

    # Admin User Management API
    path(
        'admin/users/',
        AdminUserListView.as_view(),
        name='admin_user_list'
    ),

    # Admin Crop Management APIs
    path(
        'admin/crops/',
        AdminCropListCreateView.as_view(),
        name='admin_crop_list'
    ),
    path(
        'admin/crops/<int:pk>/',
        AdminCropDetailView.as_view(),
        name='admin_crop_detail'
    ),

    # Admin Disease Management APIs
    path(
        'admin/diseases/',
        AdminDiseaseListCreateView.as_view(),
        name='admin_disease_list'
    ),
    path(
        'admin/diseases/<int:pk>/',
        AdminDiseaseDetailView.as_view(),
        name='admin_disease_detail'
    ),

    # Admin Detection Records API
    path(
        'admin/detections/',
        AdminDetectionListView.as_view(),
        name='admin_detection_list'
    ),

]
