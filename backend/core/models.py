 
from django.db import models
from django.contrib.auth.models import AbstractUser
from django.contrib.auth.base_user import BaseUserManager


# Custom User Manager
class CustomUserManager(BaseUserManager):

    def create_user(self, email, password=None, **extra_fields):

        if not email:
            raise ValueError('Email is required')

        email = self.normalize_email(email)
        extra_fields.setdefault('username', email)

        user = self.model(
            email=email,
            **extra_fields
        )

        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):

        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)
        extra_fields.setdefault('role', 'admin')

        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser must have is_staff=True')

        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_superuser=True')

        return self.create_user(
            email,
            password,
            **extra_fields
        )


# User Model
class User(AbstractUser):

    id = None

    objects = CustomUserManager()

    ROLE_CHOICES = [
        ('farmer', 'Farmer'),
        ('expert', 'Expert'),
        ('admin', 'Admin'),
    ]

    LANGUAGE_CHOICES = [
        ('en', 'English'),
        ('bn', 'Bangla'),
    ]

    user_id = models.AutoField(primary_key=True)

    full_name = models.CharField(max_length=150)

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=20)

    role = models.CharField(
        max_length=10,
        choices=ROLE_CHOICES,
        default='farmer'
    )

    preferred_language = models.CharField(
        max_length=2,
        choices=LANGUAGE_CHOICES,
        default='en'
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['full_name']

    def __str__(self):
        return self.email


# Crop Model
class Crop(models.Model):

    crop_id = models.AutoField(primary_key=True)

    name_en = models.CharField(max_length=100)

    name_bn = models.CharField(max_length=100)

    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name_en


# Disease Model
class Disease(models.Model):

    disease_id = models.AutoField(primary_key=True)

    crop = models.ForeignKey(
        Crop,
        on_delete=models.CASCADE,
        related_name='diseases'
    )

    name_en = models.CharField(max_length=150)

    name_bn = models.CharField(max_length=150)

    model_class_label = models.CharField(max_length=150)

    is_healthy_class = models.BooleanField(default=False)

    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name_en


# Knowledge Source Model
class KnowledgeSource(models.Model):

    source_id = models.AutoField(primary_key=True)

    title = models.CharField(max_length=255)

    ORGANIZATION_CHOICES = [
        ('DAE', 'DAE'),
        ('BARI', 'BARI'),
        ('BRRI', 'BRRI'),
        ('other', 'Other'),
    ]

    organization = models.CharField(
        max_length=10,
        choices=ORGANIZATION_CHOICES
    )

    reference_url = models.URLField(max_length=500)

    publication_year = models.IntegerField(
        null=True,
        blank=True
    )

    def __str__(self):
        return self.title


# Disease Guidance Model
class DiseaseGuidance(models.Model):

    LANGUAGE_CHOICES = [
        ('en', 'English'),
        ('bn', 'Bangla'),
    ]

    guidance_id = models.AutoField(primary_key=True)

    disease = models.ForeignKey(
        Disease,
        on_delete=models.CASCADE,
        related_name='guidance'
    )

    language = models.CharField(
        max_length=2,
        choices=LANGUAGE_CHOICES
    )

    symptoms = models.TextField()

    causes = models.TextField()

    treatment_steps = models.TextField()

    prevention_measures = models.TextField()

    source = models.ForeignKey(
        KnowledgeSource,
        on_delete=models.PROTECT
    )

    is_verified = models.BooleanField(default=False)

    verified_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='verified_guidance'
    )

    verified_at = models.DateTimeField(
        null=True,
        blank=True
    )

    review_note = models.TextField(blank=True)

    def __str__(self):
        return f"{self.disease.name_en} - {self.language}"


# Detection Model
class Detection(models.Model):

    STATUS_CHOICES = [
    ('confident', 'Confident'),  # Legacy records
    ('detected', 'Disease Detected'),
    ('healthy', 'Healthy'),
    ('uncertain', 'Uncertain'),
    ('rejected', 'Rejected'),
]

    detection_id = models.AutoField(primary_key=True)

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='detections'
    )

    predicted_disease = models.ForeignKey(
        Disease,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    # Uploaded image will be stored in media/detections/
    image_path = models.ImageField(
        upload_to='detections/'
    )

    confidence_score = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    threshold_used = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES
    )

    model_version = models.CharField(max_length=50)

    detected_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Detection {self.detection_id}"


# System Settings Model
class SystemSettings(models.Model):

    setting_id = models.AutoField(primary_key=True)

    setting_key = models.CharField(max_length=100)

    setting_value = models.CharField(max_length=255)

    updated_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.setting_key
