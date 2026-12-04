from django.urls import path
from .views import RegisterView,  UserProfileView
from .views import (
    RegisterView,
    UserProfileView,
    JobSeekerDashboardView,
    RecruiterDashboardView,
    AdminDashboardView,
    JobSeekerProfileView,
    CompanyProfileView,
    JobPostingView,
    JobApplicationView,
    RecruiterApplicationsView,
   RecruiterUpdateApplicationStatusView,
   AdminManageUsersView,
  AdminUpdateUserStatusView,
   AdminManageJobsView,
    AdminUpdateJobStatusView,
    JobCategoryView,
    ApprovedJobsView
)
 


urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
        path('profile/', UserProfileView.as_view(), name='profile'),
        path('seeker-dashboard/', JobSeekerDashboardView.as_view()),
path('recruiter-dashboard/', RecruiterDashboardView.as_view()),
path('admin-dashboard/', AdminDashboardView.as_view()),
path('seeker-profile/', JobSeekerProfileView.as_view(), name='seeker-profile'),
path('company-profile/', CompanyProfileView.as_view(), name='company-profile'),
path('jobs/', JobPostingView.as_view(), name='jobs'),
path('applications/', JobApplicationView.as_view(), name='applications'),
path('recruiter-applications/', RecruiterApplicationsView.as_view(), name='recruiter-applications'),
path(
    'recruiter-applications/<int:application_id>/status/',
    RecruiterUpdateApplicationStatusView.as_view(),
    name='update-application-status'
),
path('admin/users/', AdminManageUsersView.as_view(), name='admin-users'),
path('admin/users/<int:user_id>/status/',AdminUpdateUserStatusView.as_view(),name='admin-update-user-status'
),
path('admin/jobs/', AdminManageJobsView.as_view(), name='admin-jobs'),
path(
    'admin/jobs/<int:job_id>/status/',
    AdminUpdateJobStatusView.as_view(),
    name='admin-update-job-status'
),
path('jobs/<int:job_id>/', JobPostingView.as_view(), name='update-job'),
path('admin/categories/', JobCategoryView.as_view(), name='admin-categories'),
path(
    'admin/categories/<int:category_id>/',
    JobCategoryView.as_view(),
    name='admin-category-detail'
),
path('approved-jobs/', ApprovedJobsView.as_view(), name='approved-jobs'),
]