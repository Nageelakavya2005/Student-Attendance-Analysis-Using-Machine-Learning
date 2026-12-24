from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid

class Organization(models.Model):
    organization_id = models.CharField(max_length=50, unique=True, default=uuid.uuid4, editable=False)
    organization_name = models.CharField(max_length=255, unique=True)
    organization_email = models.EmailField(unique=True)
    contact_number = models.CharField(max_length=20)
    address = models.TextField()
    logo = models.ImageField(upload_to='org_logos/', null=True, blank=True)
    website = models.URLField(blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    registration_date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=[('Active', 'Active'), ('Inactive', 'Inactive')], default='Active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.organization_name

class User(AbstractUser):
    ROLE_CHOICES = (
        ('Admin', 'Admin'),
        ('Faculty', 'Faculty'),
        ('Student', 'Student'),
    )
    user_id = models.CharField(max_length=50, unique=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, blank=True, null=True)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='Student')
    organization = models.ForeignKey(Organization, on_delete=models.CASCADE, related_name='users', null=True, blank=True)
    profile_image = models.ImageField(upload_to='profile_images/', null=True, blank=True)
    status = models.CharField(max_length=20, choices=[('Active', 'Active'), ('Pending', 'Pending'), ('Inactive', 'Inactive')], default='Active')
    
    def __str__(self):
        org_name = self.organization.organization_name if self.organization else "System Admin"
        return f"{self.username} ({self.role}) - {org_name}"

class AdminProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='admin_profile')
    admin_id = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return f"Admin: {self.user.username}"

class FacultyProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='faculty_profile')
    faculty_id = models.CharField(max_length=50, unique=True)
    department = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    branch = models.CharField(max_length=100, null=True, blank=True)
    year = models.IntegerField(default=1)
    section = models.CharField(max_length=10, null=True, blank=True)

    def __str__(self):
        return f"Faculty: {self.user.username}"

class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    student_id = models.CharField(max_length=50, unique=True)
    branch = models.CharField(max_length=100)
    year = models.IntegerField(default=1)
    section = models.CharField(max_length=10)
    gender = models.CharField(max_length=20, choices=[('Male', 'Male'), ('Female', 'Female'), ('Other', 'Other')])

    def __str__(self):
        return f"Student: {self.user.username}"

class AttendanceRecord(models.Model):
    organization = models.ForeignKey(Organization, on_delete=models.CASCADE)
    student = models.ForeignKey(StudentProfile, on_delete=models.CASCADE)
    date = models.DateField()
    status = models.CharField(max_length=10, choices=[('Present', 'Present'), ('Absent', 'Absent')])
    
    def __str__(self):
        return f"{self.student.user.username} - {self.date} - {self.status}"

class PredictionResult(models.Model):
    organization = models.ForeignKey(Organization, on_delete=models.CASCADE)
    student = models.ForeignKey(StudentProfile, on_delete=models.CASCADE)
    prediction_date = models.DateTimeField(auto_now_add=True)
    risk_level = models.CharField(max_length=20, choices=[('Low', 'Low'), ('Medium', 'Medium'), ('High', 'High')])
    pass_probability = models.FloatField()
    
    def __str__(self):
        return f"{self.student.user.username} - {self.risk_level}"
