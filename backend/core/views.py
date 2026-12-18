 
from django.db import transaction
from django.utils import timezone
from .ai_service import run_prediction

from rest_framework import status, generics
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated,
    IsAdminUser
)
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework_simplejwt.tokens import RefreshToken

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


# =====================================
# User Registration API
# =====================================

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


# =====================================
# User Profile API
# =====================================

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


# =====================================
# Change Password API
# =====================================

class ChangePasswordView(generics.GenericAPIView):
    serializer_class = ChangePasswordSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({
            "message": "Password changed successfully."
        }, status=status.HTTP_200_OK)


# =====================================
# Farmer Crop List API
# =====================================

class CropListView(generics.ListAPIView):
    queryset = Crop.objects.filter(is_active=True)
    serializer_class = CropSerializer
    permission_classes = [AllowAny]


# =====================================
# Disease List API
# =====================================

class DiseaseListView(generics.ListAPIView):
    serializer_class = DiseaseSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Disease.objects.filter(is_active=True)

        crop_id = self.request.query_params.get('crop')

        if crop_id:
            queryset = queryset.filter(crop_id=crop_id)

        return queryset


# =====================================
# Disease Guidance API
# =====================================

 
class DiseaseGuidanceListView(generics.ListAPIView):
    serializer_class = DiseaseGuidanceSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = DiseaseGuidance.objects.filter(
            disease__is_active=True
        ).select_related(
            'disease',
            'source'
        )

        disease_id = self.request.query_params.get('disease')
        language = self.request.query_params.get('language')

        # Filter by disease
        if disease_id:
            queryset = queryset.filter(disease_id=disease_id)

        # Filter by language
        if language:
            queryset = queryset.filter(language=language)

        # Only admin users can request unverified guidance
        include_unverified = (
            self.request.query_params.get('include_unverified') == 'true'
        )

        user = self.request.user

        if not (
            include_unverified
            and user.is_authenticated
            and user.role == 'admin'
        ):
            queryset = queryset.filter(is_verified=True)

        return queryset.order_by('language')
  # =====================================
# Admin Disease Guidance Verification API
# =====================================

class AdminDiseaseGuidanceVerifyView(generics.UpdateAPIView):

    queryset = DiseaseGuidance.objects.all()
    serializer_class = DiseaseGuidanceSerializer
    permission_classes = [IsAdminUser]

    http_method_names = ['patch']

    def patch(self, request, *args, **kwargs):

        guidance = self.get_object()

        if guidance.is_verified:
            return Response({
                "message": "This guidance is already verified."
            }, status=status.HTTP_400_BAD_REQUEST)

        review_note = request.data.get(
            "review_note",
            "Reviewed and approved by admin."
        )

        guidance.is_verified = True
        guidance.verified_by = request.user
        guidance.verified_at = timezone.now()
        guidance.review_note = review_note

        guidance.save()

        return Response({
            "message": "Disease guidance verified successfully.",
            "guidance": DiseaseGuidanceSerializer(guidance).data
        }, status=status.HTTP_200_OK)
# =====================================
# Detection Image Upload API
# =====================================

 
class DetectionUploadView(generics.CreateAPIView):
    serializer_class = DetectionUploadSerializer
    permission_classes = [IsAuthenticated]

    parser_classes = [
        MultiPartParser,
        FormParser
    ]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            with transaction.atomic():
                detection = serializer.save(
                    user=request.user,
                    confidence_score=0,
                    threshold_used=0.75,
                    status='uncertain',
                    model_version='pending'
                )

                prediction = run_prediction(
                    detection.image_path.path
                )

                prediction_status = prediction.get("status")

                if prediction_status == "error":
                    raise RuntimeError(
                        prediction.get("message", "AI prediction failed.")
                    )

                class_label = prediction.get("class_label")
                disease = None

                if class_label:
                    disease = Disease.objects.filter(
                        model_class_label=class_label,
                        is_active=True
                    ).first()

                if prediction_status in [
                    "detected",
                    "healthy",
                    "uncertain"
                ] and class_label and disease is None:
                    raise RuntimeError(
                        f"Disease mapping not found for {class_label}"
                    )

                detection.predicted_disease = disease
                detection.confidence_score = round(
                    float(prediction.get("confidence_percentage", 0)),
                    2
                )
                detection.threshold_used = 0.75
                detection.status = prediction_status
                detection.model_version = prediction.get(
                    "model_version", "unknown"
                )

                detection.save()

                return Response({
                    **DetectionSerializer(detection).data,

                    "predicted_disease": (
                        prediction.get("predicted_disease")
                        if prediction_status in ["detected", "healthy"]
                        else None
                    ),

                    # Added for frontend guidance API
                    "predicted_disease_id": (
                        disease.disease_id if disease else None
                    ),

                    "confidence": prediction.get(
                        "confidence_percentage"
                    ),

                    "description": "Disease information pending.",
                    "treatment": "Verified treatment information unavailable.",
                    "prevention": "Verified treatment information unavailable.",

                    "message": prediction.get("message", "")

                }, status=status.HTTP_201_CREATED)

        except Exception as error:
            return Response({
                "error": str(error)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# =====================================
# Detection History API
# =====================================

class DetectionHistoryView(generics.ListAPIView):
    serializer_class = DetectionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Detection.objects.filter(
            user=self.request.user
        ).order_by('-detected_at')


# =====================================
# User Logout API
# =====================================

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


# =====================================
# Admin Dashboard API
# =====================================

class AdminDashboardView(generics.GenericAPIView):
    permission_classes = [IsAdminUser]

    def get(self, request):

        recent_detections = Detection.objects.order_by(
            '-detected_at'
        )[:10]

        return Response({
            "total_users": User.objects.count(),

            "total_farmers": User.objects.filter(
                role="farmer"
            ).count(),

            "total_experts": User.objects.filter(
                role="expert"
            ).count(),

            "total_crops": Crop.objects.count(),

            "total_diseases": Disease.objects.count(),

            "total_detections": Detection.objects.count(),

            "recent_detections": DetectionSerializer(
                recent_detections,
                many=True
            ).data

        }, status=status.HTTP_200_OK)


# =====================================
# Admin User Management API
# =====================================

class AdminUserListView(generics.ListAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        queryset = User.objects.all().order_by('user_id')

        role = self.request.query_params.get('role')

        if role in ['farmer', 'expert', 'admin']:
            queryset = queryset.filter(role=role)

        return queryset


# =====================================
# Admin Crop Management API
# =====================================

class AdminCropListCreateView(generics.ListCreateAPIView):
    queryset = Crop.objects.all().order_by('crop_id')
    serializer_class = CropSerializer
    permission_classes = [IsAdminUser]


# =====================================
# Admin Crop Edit and Delete API
# =====================================

class AdminCropDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Crop.objects.all()
    serializer_class = CropSerializer
    permission_classes = [IsAdminUser]


# =====================================
# Admin Disease Management API
# =====================================

class AdminDiseaseListCreateView(generics.ListCreateAPIView):
    queryset = Disease.objects.all().order_by('disease_id')
    serializer_class = DiseaseSerializer
    permission_classes = [IsAdminUser]


class AdminDiseaseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Disease.objects.all()
    serializer_class = DiseaseSerializer
    permission_classes = [IsAdminUser]


# =====================================
# Admin Detection Records API
# =====================================

class AdminDetectionListView(generics.ListAPIView):
    serializer_class = DetectionSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        return Detection.objects.all().order_by('-detected_at')
