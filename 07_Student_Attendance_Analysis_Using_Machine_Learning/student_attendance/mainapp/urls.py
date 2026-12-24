from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('features/', views.features, name='features'),
    path('how-it-works/', views.how_it_works, name='how_it_works'),
    path('contact/', views.contact, name='contact'),
    path('login/', views.user_login, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('forgot-password/', views.forgot_password_view, name='forgot_password'),
    
    # SaaS Registration Paths
    path('register/admin/', views.admin_register_view, name='admin_register'),
    path('register/student/', views.student_register_view, name='student_register'),
    path('register/faculty/', views.faculty_register_view, name='faculty_register'),
    
    # Dashboard Paths
    path('dashboard/admin/', views.dashboard_admin, name='dashboard_admin'),
    path('dashboard/faculty/', views.dashboard_faculty, name='dashboard_faculty'),
    path('dashboard/faculty/my-students/', views.faculty_my_students, name='faculty_my_students'),
    path('dashboard/faculty/mark-attendance/', views.faculty_mark_attendance, name='faculty_mark_attendance'),
    path('dashboard/faculty/print-report/', views.print_student_attendance_pdf, name='print_report'),
    path('dashboard/view-student/<int:student_id>/', views.view_student_profile, name='view_student_profile'),
    path('dashboard/student/', views.dashboard_student, name='dashboard_student'),
    path('dashboard/student/profile/', views.student_profile, name='student_profile'),
    path('dashboard/student/attendance/', views.student_attendance, name='student_attendance'),
    
    # User Management
    path('dashboard/admin/users/', views.user_management, name='user_management'),
    path('dashboard/admin/add-student/', views.add_student, name='add_student'),
    path('dashboard/admin/users/delete/<int:user_id>/', views.delete_user, name='delete_user'),
    path('dashboard/admin/users/suspend/<int:user_id>/', views.suspend_user, name='suspend_user'),
    path('dashboard/admin/add-record/', views.add_record, name='add_record'),
    path('dashboard/admin/reports/', views.reports_admin, name='reports'),
    path('dashboard/admin/faculty/', views.faculty_management, name='faculty_management'),
    path('dashboard/admin/add-faculty/', views.add_faculty, name='add_faculty'),
    path('dashboard/admin/settings/', views.settings_admin, name='settings'),
    
    # API endpoints
    path('api/dashboard/stats/', views.dashboard_api_stats, name='dashboard_api_stats'),
]
