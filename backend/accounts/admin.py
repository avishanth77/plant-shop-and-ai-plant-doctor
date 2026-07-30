from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):

    list_display = (
        "username",
        "email",
        "phone_number",
        "city",
        "country",
        "is_staff",
    )

    search_fields = (
        "username",
        "email",
        "phone_number",
    )

    list_filter = (
        "is_staff",
        "is_superuser",
        "is_active",
    )