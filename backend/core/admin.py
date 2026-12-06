 
from django.contrib import admin
from .models import (
    User,
    Crop,
    Disease,
    KnowledgeSource,
    DiseaseGuidance,
    Detection,
    SystemSettings
)


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('user_id', 'full_name', 'email', 'role', 'is_active')
    search_fields = ('full_name', 'email')
    list_filter = ('role', 'is_active')


@admin.register(Crop)
class CropAdmin(admin.ModelAdmin):
    list_display = ('crop_id', 'name_en', 'name_bn', 'is_active')
    search_fields = ('name_en', 'name_bn')


@admin.register(Disease)
class DiseaseAdmin(admin.ModelAdmin):
    list_display = ('disease_id', 'name_en', 'name_bn', 'crop', 'is_active')
    search_fields = ('name_en', 'name_bn')
    list_filter = ('crop', 'is_active')


@admin.register(KnowledgeSource)
class KnowledgeSourceAdmin(admin.ModelAdmin):
    list_display = ('source_id', 'title', 'organization', 'publication_year')
    search_fields = ('title', 'organization')


@admin.register(DiseaseGuidance)
class DiseaseGuidanceAdmin(admin.ModelAdmin):
    list_display = ('guidance_id', 'disease', 'language', 'is_verified')
    list_filter = ('language', 'is_verified')


@admin.register(Detection)
class DetectionAdmin(admin.ModelAdmin):
    list_display = (
        'detection_id',
        'user',
        'predicted_disease',
        'confidence_score',
        'status',
        'detected_at'
    )
    list_filter = ('status', 'detected_at')
    search_fields = ('user__email',)


@admin.register(SystemSettings)
class SystemSettingsAdmin(admin.ModelAdmin):
    list_display = ('setting_id', 'setting_key', 'setting_value', 'updated_at')
    search_fields = ('setting_key',)
