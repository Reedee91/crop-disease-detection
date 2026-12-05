 
from django.urls import path

from .views import (
    RegisterView,
    ProfileView,
    ChangePasswordView,
    CropListView
)

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView
)


urlpatterns = [
    # Authentication APIs
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Profile APIs
    path('profile/', ProfileView.as_view(), name='profile'),
    path('change-password/', ChangePasswordView.as_view(), name='change_password'),

    # Crop API
    path('crops/', CropListView.as_view(), name='crop_list'),
]
