from django import forms
from .models import User, Organization, StudentProfile, FacultyProfile, AdminProfile

class OrganizationRegistrationForm(forms.ModelForm):
    # Admin fields
    admin_username = forms.CharField(max_length=150)
    admin_email = forms.EmailField()
    admin_password = forms.CharField(widget=forms.PasswordInput)
    confirm_password = forms.CharField(widget=forms.PasswordInput)

    class Meta:
        model = Organization
        fields = ['organization_name', 'organization_email', 'contact_number', 'address', 'website', 'logo', 'description']

    def clean(self):
        cleaned_data = super().clean()
        if cleaned_data.get("admin_password") != cleaned_data.get("confirm_password"):
            raise forms.ValidationError("Passwords do not match.")
        if User.objects.filter(email=cleaned_data.get("admin_email")).exists():
            raise forms.ValidationError("Admin Email is already in use.")
        if User.objects.filter(username=cleaned_data.get("admin_username")).exists():
            raise forms.ValidationError("Admin Username is already in use.")
        return cleaned_data

class StudentRegistrationForm(forms.ModelForm):
    password = forms.CharField(widget=forms.PasswordInput)
    organization_name = forms.CharField(max_length=255) 
    username = forms.CharField(max_length=150)
    email = forms.EmailField()
    phone = forms.CharField(max_length=15, required=False)

    class Meta:
        model = StudentProfile
        fields = ['student_id', 'branch', 'year', 'section', 'gender']

class FacultyRegistrationForm(forms.ModelForm):
    password = forms.CharField(widget=forms.PasswordInput)
    organization_name = forms.CharField(max_length=255)
    username = forms.CharField(max_length=150)
    email = forms.EmailField()
    phone = forms.CharField(max_length=15, required=False)

    class Meta:
        model = FacultyProfile
        fields = ['faculty_id', 'department', 'designation']

class AdminRegistrationForm(forms.ModelForm):
    password = forms.CharField(widget=forms.PasswordInput)
    organization_name = forms.CharField(max_length=255)
    username = forms.CharField(max_length=150)
    email = forms.EmailField()
    phone = forms.CharField(max_length=15, required=False)

    class Meta:
        model = AdminProfile
        fields = ['admin_id']

class LoginForm(forms.Form):
    email = forms.EmailField(required=True)
    password = forms.CharField(widget=forms.PasswordInput, required=True)
    remember_me = forms.BooleanField(required=False)
