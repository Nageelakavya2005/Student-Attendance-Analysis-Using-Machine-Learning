from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Organization, User, AdminProfile, FacultyProfile, StudentProfile, AttendanceRecord, PredictionResult

class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ['username', 'email', 'role', 'organization', 'phone', 'is_staff']
    list_filter = ['role', 'organization', 'is_staff', 'is_active']
    fieldsets = UserAdmin.fieldsets + (
        ('Role & SaaS Details', {'fields': ('role', 'organization', 'phone', 'profile_image', 'status')}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Role & SaaS Details', {'fields': ('email', 'role', 'organization', 'phone', 'status')}),
    )
    search_fields = ['username', 'email', 'phone']

class OrganizationAdmin(admin.ModelAdmin):
    list_display = ['organization_name', 'organization_email', 'status', 'registration_date']
    search_fields = ['organization_name', 'organization_email']
    list_filter = ['status']

admin.site.register(Organization, OrganizationAdmin)
admin.site.register(User, CustomUserAdmin)
admin.site.register(AdminProfile)
admin.site.register(FacultyProfile)
admin.site.register(StudentProfile)
admin.site.register(AttendanceRecord)
admin.site.register(PredictionResult)
