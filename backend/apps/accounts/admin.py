"""
Admin configuration for accounts app
"""
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from apps.accounts.models import User, UserProfile


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """Admin interface for User model"""
    list_display = ['email', 'username', 'is_premium', 'is_staff', 'created_at']
    list_filter = ['is_premium', 'is_staff', 'is_superuser']
    search_fields = ['email', 'username']


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    """Admin interface for UserProfile model"""
    list_display = ['user', 'age', 'weight', 'height', 'activity_level']
    search_fields = ['user__email', 'user__username']

