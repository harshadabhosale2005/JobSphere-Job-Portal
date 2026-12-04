from rest_framework.views import APIView
from rest_framework.response import Response

from rest_framework.permissions import IsAuthenticated
from .serializers import RegisterSerializer
from .models import JobSeekerProfile, User,   JobCategory
from .serializers import JobSeekerProfileSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from .permissions import IsJobSeeker, IsRecruiter, IsAdmin
from .models import CompanyProfile
from .serializers import CompanyProfileSerializer
from .models import JobPosting
from .serializers import JobPostingSerializer
from .models import JobApplication, JobPosting
from .serializers import JobApplicationSerializer,JobCategorySerializer



class RegisterView(APIView):

    def post(self, request):

        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                {
                    "message": "Registration successful!",
                    "user": serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )



class UserProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        return Response({
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "role": user.role,
            "phone_number": user.phone_number
        })


class JobSeekerDashboardView(APIView):

    permission_classes = [IsAuthenticated, IsJobSeeker]

    def get(self, request):
        applications = JobApplication.objects.filter(
            applicant=request.user
        )

        total_applications = applications.count()

        pending_applications = applications.filter(
            status="APPLIED"
        ).count()

        shortlisted_applications = applications.filter(
            status="SHORTLISTED"
        ).count()

        rejected_applications = applications.filter(
            status="REJECTED"
        ).count()

        recent_applications = applications.select_related(
            'job',
            'job__company'
        ).order_by('-applied_at')[:5]

        recent_data = []

        for application in recent_applications:
            recent_data.append({
                "job_title": application.job.title,
                "company_name": application.job.company.company_name,
                "applied_at": application.applied_at,
                "status": application.status
            })

        return Response({
            "message": "Welcome to Job Seeker Dashboard",
            "role": request.user.role,
            "total_applications": total_applications,
            "pending_applications": pending_applications,
            "shortlisted_applications": shortlisted_applications,
            "rejected_applications": rejected_applications,
            "recent_applications": recent_data
        })


class RecruiterDashboardView(APIView):

    permission_classes = [IsAuthenticated, IsRecruiter]

    def get(self, request):

        jobs = JobPosting.objects.filter(recruiter=request.user)

        total_jobs = jobs.count()

        active_jobs = jobs.filter(status='APPROVED').count()

        applications = JobApplication.objects.filter(job__recruiter=request.user)

        total_applicants = applications.count()

        pending_applications = applications.filter(
            status='APPLIED'
        ).count()

        recent_applications = applications.select_related(
            'job', 'applicant'
        ).order_by('-applied_at')[:5]

        recent_data = []

        for application in recent_applications:
            recent_data.append({
                "applicant_name": application.applicant.username,
                "job_title": application.job.title,
                "status": application.status,
                "applied_at": application.applied_at
            })

        return Response({
            "total_jobs": total_jobs,
            "active_jobs": active_jobs,
            "total_applicants": total_applicants,
            "pending_applications": pending_applications,
            "recent_applications": recent_data
        })


class AdminDashboardView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        total_users = User.objects.count()

        total_job_seekers = User.objects.filter(
            role="JOB_SEEKER"
        ).count()

        total_recruiters = User.objects.filter(
            role="RECRUITER"
        ).count()

        total_jobs = JobPosting.objects.count()

        pending_jobs = JobPosting.objects.filter(
            status="PENDING"
        ).count()

        recent_jobs = JobPosting.objects.select_related(
            "company"
        ).order_by("-created_at")[:5]

        recent_jobs_data = []

        for job in recent_jobs:
            recent_jobs_data.append({
                "id": job.id,
                "title": job.title,
                "company_name": job.company.company_name,
                "location": job.location,
                "status": job.status,
                "created_at": job.created_at
            })

        return Response({
            "message": "Welcome to Admin Dashboard",
            "role": request.user.role,
            "total_users": total_users,
            "total_job_seekers": total_job_seekers,
            "total_recruiters": total_recruiters,
            "total_jobs": total_jobs,
            "pending_jobs": pending_jobs,
            "recent_jobs": recent_jobs_data
        })

class AdminManageUsersView(APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            return [IsAuthenticated()]

        return [IsAuthenticated(), IsAdmin()]

    def get(self, request):
        users = User.objects.all().values(
            'id',
            'username',
            'email',
            'role',
            'is_active'
        )

        return Response(users)


class AdminUpdateUserStatusView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def put(self, request, user_id):

        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response(
                {"message": "User not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        is_active = request.data.get('is_active')

        if not isinstance(is_active, bool):
            return Response(
                {"message": "is_active must be true or false."},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.is_active = is_active
        user.save()

        return Response({
            "message": "User status updated successfully.",
            "is_active": user.is_active
        })


class AdminManageJobsView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        jobs = JobPosting.objects.all().order_by('-created_at')

        serializer = JobPostingSerializer(
            jobs,
            many=True
        )

        return Response(serializer.data)

class AdminUpdateJobStatusView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def put(self, request, job_id):

        try:
            job = JobPosting.objects.get(id=job_id)
        except JobPosting.DoesNotExist:
            return Response(
                {"message": "Job not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        new_status = request.data.get('status')

        valid_statuses = ['PENDING', 'APPROVED', 'REJECTED']

        if new_status not in valid_statuses:
            return Response(
                {"message": "Invalid job status."},
                status=status.HTTP_400_BAD_REQUEST
            )

        job.status = new_status
        job.save()

        return Response({
            "message": "Job status updated successfully.",
            "status": job.status
        })



class JobSeekerProfileView(APIView):

    permission_classes = [IsAuthenticated, IsJobSeeker]

    def get(self, request):
        try:
            profile = JobSeekerProfile.objects.get(user=request.user)
            serializer = JobSeekerProfileSerializer(profile)
            return Response(serializer.data)

        except JobSeekerProfile.DoesNotExist:
            return Response(
                {"message": "Profile not found. Please create your profile."},
                status=status.HTTP_404_NOT_FOUND
            )

    def post(self, request):
        if JobSeekerProfile.objects.filter(user=request.user).exists():
            return Response(
                {"message": "Profile already exists."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = JobSeekerProfileSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request):
        try:
            profile = JobSeekerProfile.objects.get(user=request.user)

        except JobSeekerProfile.DoesNotExist:
            return Response(
                {"message": "Profile not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = JobSeekerProfileSerializer(
            profile,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CompanyProfileView(APIView):
    permission_classes = [IsAuthenticated, IsRecruiter]

    def get(self, request):
        try:
            profile = CompanyProfile.objects.get(user=request.user)
            serializer = CompanyProfileSerializer(profile)
            return Response(serializer.data)

        except CompanyProfile.DoesNotExist:
            return Response(
                {"message": "Company profile not found."},
                status=status.HTTP_404_NOT_FOUND
            )

    def post(self, request):
        if CompanyProfile.objects.filter(user=request.user).exists():
            return Response(
                {"message": "Company profile already exists."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = CompanyProfileSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request):
        try:
            profile = CompanyProfile.objects.get(user=request.user)
        except CompanyProfile.DoesNotExist:
            return Response(
                {"message": "Company profile not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = CompanyProfileSerializer(
            profile, data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class JobPostingView(APIView):
    permission_classes = [IsAuthenticated, IsRecruiter]

    def get(self, request):
        jobs = JobPosting.objects.filter(recruiter=request.user)
        serializer = JobPostingSerializer(jobs, many=True)
        return Response(serializer.data)

    def post(self, request):
        try:
            company = CompanyProfile.objects.get(user=request.user)
        except CompanyProfile.DoesNotExist:
            return Response(
                {"message": "Please create your company profile first."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = JobPostingSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(
                recruiter=request.user,
                company=company
            )
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def put(self, request, job_id):
        try:
            job = JobPosting.objects.get(
                id=job_id,
                recruiter=request.user
            )
        except JobPosting.DoesNotExist:
            return Response(
                {"message": "Job not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = JobPostingSerializer(
            job,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
    def delete(self, request, job_id):
        try:
            job = JobPosting.objects.get(
            id=job_id,
            recruiter=request.user
        )
        except JobPosting.DoesNotExist:
            return Response(
                {"message": "Job not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if job.applications.exists():
            return Response(
                {
                    "message": "This job has applications. You cannot delete it."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        job.delete()

        return Response(
            {"message": "Job deleted successfully."},
            status=status.HTTP_200_OK
        )   
class ApprovedJobsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        jobs = JobPosting.objects.filter(
            status="APPROVED"
        ).order_by("-created_at")

        serializer = JobPostingSerializer(
            jobs,
            many=True
        )

        return Response(serializer.data)

class JobApplicationView(APIView):
    permission_classes = [IsAuthenticated, IsJobSeeker]

    def get(self, request):
        applications = JobApplication.objects.filter(
            applicant=request.user
        )
        serializer = JobApplicationSerializer(
            applications, many=True
        )
        return Response(serializer.data)

    def post(self, request):
        job_id = request.data.get('job')

        try:
            job = JobPosting.objects.get(
                id=job_id,
                status='APPROVED'
            )
        except JobPosting.DoesNotExist:
            return Response(
                {"message": "Job not found or not approved."},
                status=status.HTTP_404_NOT_FOUND
            )

        if JobApplication.objects.filter(
            job=job,
            applicant=request.user
        ).exists():
            return Response(
                {"message": "You have already applied for this job."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = JobApplicationSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(
                applicant=request.user,
                job=job
            )
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def put(self, request):
        try:
            application = JobApplication.objects.get(
                applicant=request.user,
                job_id=request.data.get('job')
            )
        except JobApplication.DoesNotExist:
            return Response(
                {"message": "Application not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = JobApplicationSerializer(
            application,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class RecruiterApplicationsView(APIView):
    permission_classes = [IsAuthenticated, IsRecruiter]

    def get(self, request):
        applications = JobApplication.objects.filter(
            job__recruiter=request.user
        )

        serializer = JobApplicationSerializer(
            applications,
            many=True
        )

        return Response(serializer.data)

class RecruiterUpdateApplicationStatusView(APIView):
    permission_classes = [IsAuthenticated, IsRecruiter]

    def put(self, request, application_id):

        try:
            application = JobApplication.objects.get(
                id=application_id,
                job__recruiter=request.user
            )
        except JobApplication.DoesNotExist:
            return Response(
                {"message": "Application not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        new_status = request.data.get('status')

        valid_statuses = [
            'APPLIED',
            'UNDER_REVIEW',
            'SHORTLISTED',
            'INTERVIEW_SCHEDULED',
            'SELECTED',
            'REJECTED'
        ]

        if new_status not in valid_statuses:
            return Response(
                {"message": "Invalid application status."},
                status=status.HTTP_400_BAD_REQUEST
            )

        application.status = new_status
        application.save()

        return Response({
            "message": "Application status updated successfully.",
            "status": application.status
        })


class JobCategoryView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [IsAuthenticated()]

        return [IsAuthenticated(), IsAdmin()]

    def get(self, request):
        categories = JobCategory.objects.all().order_by("name")
        serializer = JobCategorySerializer(categories, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = JobCategorySerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def put(self, request, category_id):
        try:
            category = JobCategory.objects.get(id=category_id)
        except JobCategory.DoesNotExist:
            return Response(
                {"message": "Category not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = JobCategorySerializer(
            category,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, category_id):
        try:
            category = JobCategory.objects.get(id=category_id)
        except JobCategory.DoesNotExist:
            return Response(
                {"message": "Category not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        category.delete()

        return Response(
            {"message": "Category deleted successfully."},
            status=status.HTTP_200_OK
        )
