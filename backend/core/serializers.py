
from rest_framework import serializers
from .models import User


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

