 
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework import status, generics
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated,
    IsAdminUser
)
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.views import APIView

from .models import (
    User,
    Crop,
    Disease,
    DiseaseGuidance,
    Detection
)

from .serializers import (
    RegisterSerializer,
    ProfileSerializer,
    ChangePasswordSerializer,
    CropSerializer,
    DiseaseSerializer,
    DiseaseGuidanceSerializer,
    DetectionSerializer,
    DetectionUploadSerializer
)


# ==========================================
# USER REGISTRATION API
# ==========================================

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


# ==========================================
# USER PROFILE API
# ==========================================

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


# ==========================================
# CHANGE PASSWORD API
# ==========================================

class ChangePasswordView(generics.GenericAPIView):
    serializer_class = ChangePasswordSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({
            "message": "Password changed successfully."
        })


# ==========================================
# CROP LIST API
# ==========================================

class CropListView(generics.ListAPIView):
    queryset = Crop.objects.filter(is_active=True)
    serializer_class = CropSerializer
    permission_classes = [AllowAny]


# ==========================================
# DISEASE LIST API
# ==========================================

class DiseaseListView(generics.ListAPIView):
    serializer_class = DiseaseSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Disease.objects.filter(is_active=True)

        crop_id = self.request.query_params.get('crop')

        if crop_id:
            queryset = queryset.filter(crop_id=crop_id)

        return queryset


# ==========================================
# DISEASE GUIDANCE API
# ==========================================

class DiseaseGuidanceListView(generics.ListAPIView):
    serializer_class = DiseaseGuidanceSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = DiseaseGuidance.objects.filter(
            is_verified=True,
            disease__is_active=True
        )

        disease_id = self.request.query_params.get('disease')
        language = self.request.query_params.get('language')

        if disease_id:
            queryset = queryset.filter(disease_id=disease_id)

        if language:
            queryset = queryset.filter(language=language)

        return queryset


# ==========================================
# DETECTION IMAGE UPLOAD API
# ==========================================

class DetectionUploadView(generics.CreateAPIView):
    serializer_class = DetectionUploadSerializer
    permission_classes = [IsAuthenticated]

    parser_classes = [
        MultiPartParser,
        FormParser
    ]

    def perform_create(self, serializer):
        serializer.save(
            user=self.request.user,
            confidence_score=0,
            threshold_used=0,
            status='uncertain',
            model_version='pending'
        )


# ==========================================
# DETECTION HISTORY API
# ==========================================

class DetectionHistoryView(generics.ListAPIView):
    serializer_class = DetectionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Detection.objects.filter(
            user=self.request.user
        ).order_by('-detected_at')


# ==========================================
# USER LOGOUT API
# ==========================================

class LogoutView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.data.get("refresh")

        if not refresh_token:
            return Response(
                {"error": "Refresh token is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            token = RefreshToken(refresh_token)
            token.blacklist()

            return Response(
                {"message": "Logout successful."},
                status=status.HTTP_200_OK
            )

        except Exception:
            return Response(
                {"error": "Invalid or expired refresh token."},
                status=status.HTTP_400_BAD_REQUEST
            )


# ==========================================
# ADMIN DASHBOARD API
# ==========================================

class AdminDashboardView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request):

        total_users = User.objects.count()

        total_farmers = User.objects.filter(
            role='farmer'
        ).count()

        total_experts = User.objects.filter(
            role='expert'
        ).count()

        total_crops = Crop.objects.count()

        total_diseases = Disease.objects.count()

        total_detections = Detection.objects.count()

        recent_detections = Detection.objects.order_by(
            '-detected_at'
        )[:10]

        recent_data = DetectionSerializer(
            recent_detections,
            many=True
        ).data

        return Response({
            "total_users": total_users,
            "total_farmers": total_farmers,
            "total_experts": total_experts,
            "total_crops": total_crops,
            "total_diseases": total_diseases,
            "total_detections": total_detections,
            "recent_detections": recent_data
        })
