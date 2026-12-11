 
from rest_framework import serializers

from .models import (
    User,
    Crop,
    Disease,
    KnowledgeSource,
    DiseaseGuidance,
    Detection
)


# =====================================
# User Registration Serializer
# =====================================

class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = [
            'user_id',
            'full_name',
            'email',
            'phone',
            'password',
            'role',
            'preferred_language'
        ]

    def create(self, validated_data):

        password = validated_data.pop('password')

        user = User.objects.create_user(
            username=validated_data['email'],
            password=password,
            **validated_data
        )

        return user


# =====================================
# User Profile Serializer
# =====================================

class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'user_id',
            'full_name',
            'email',
            'phone',
            'role',
            'preferred_language'
        ]

        read_only_fields = [
            'user_id',
            'email',
            'role'
        ]


# =====================================
# Change Password Serializer
# =====================================

class ChangePasswordSerializer(serializers.Serializer):

    old_password = serializers.CharField(
        write_only=True
    )

    new_password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    def validate_old_password(self, value):

        user = self.context['request'].user

        if not user.check_password(value):
            raise serializers.ValidationError(
                "Old password is incorrect."
            )

        return value

    def save(self):

        user = self.context['request'].user

        user.set_password(
            self.validated_data['new_password']
        )

        user.save()

        return user


# =====================================
# Crop Serializer
# =====================================

class CropSerializer(serializers.ModelSerializer):

    class Meta:
        model = Crop

        fields = [
            'crop_id',
            'name_en',
            'name_bn',
            'is_active'
        ]


# =====================================
# Disease Serializer
# =====================================

class DiseaseSerializer(serializers.ModelSerializer):

    class Meta:
        model = Disease

        fields = [
            'disease_id',
            'crop',
            'name_en',
            'name_bn',
            'model_class_label',
            'is_healthy_class',
            'is_active'
        ]


# =====================================
# Knowledge Source Serializer
# =====================================

class KnowledgeSourceSerializer(serializers.ModelSerializer):

    class Meta:
        model = KnowledgeSource

        fields = [
            'source_id',
            'title',
            'organization',
            'reference_url',
            'publication_year'
        ]


# =====================================
# Disease Guidance Serializer
# =====================================

class DiseaseGuidanceSerializer(serializers.ModelSerializer):

    class Meta:
        model = DiseaseGuidance

        fields = [
            'guidance_id',
            'disease',
            'language',
            'symptoms',
            'causes',
            'treatment_steps',
            'prevention_measures',
            'source',
            'is_verified',
            'verified_by',
            'verified_at',
            'review_note'
        ]


# =====================================
# Detection Serializer
# =====================================

class DetectionSerializer(serializers.ModelSerializer):

    class Meta:
        model = Detection

        fields = [
            'detection_id',
            'user',
            'predicted_disease',
            'image_path',
            'confidence_score',
            'threshold_used',
            'status',
            'model_version',
            'detected_at'
        ]

        read_only_fields = [
            'detection_id',
            'user',
            'predicted_disease',
            'confidence_score',
            'threshold_used',
            'status',
            'model_version',
            'detected_at'
        ]


# =====================================
# Detection Image Upload Serializer
# =====================================

class DetectionUploadSerializer(serializers.ModelSerializer):

    class Meta:
        model = Detection

        fields = [
            'detection_id',
            'image_path',
            'detected_at'
        ]

        read_only_fields = [
            'detection_id',
            'detected_at'
        ]

    def validate_image_path(self, value):

        allowed_extensions = [
            'jpg',
            'jpeg',
            'png'
        ]

        extension = value.name.split('.')[-1].lower()

        if extension not in allowed_extensions:
            raise serializers.ValidationError(
                "Only JPG, JPEG and PNG images are allowed."
            )

        if value.size > 5 * 1024 * 1024:
            raise serializers.ValidationError(
                "Image size must not exceed 5 MB."
            )

        return value
