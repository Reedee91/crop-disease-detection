 
from rest_framework import serializers
from .models import User, Crop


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


class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            'user_id',
            'full_name',
            'email',
            'phone',
            'preferred_language'
        ]

        read_only_fields = ['user_id', 'email']


class ChangePasswordSerializer(serializers.Serializer):

    old_password = serializers.CharField(write_only=True)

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

        user.set_password(self.validated_data['new_password'])
        user.save()

        return user
class CropSerializer(serializers.ModelSerializer):

     class Meta:
        model = Crop
        fields = [
            'crop_id',
            'name_en',
            'name_bn',
            'is_active'
        ]
