
from rest_framework import serializers
from .models import User
from .models import CompanyProfile
from .models import JobPosting
from .models import JobApplication
from .models import JobCategory


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'password',
            'role',
            'phone_number'
        ]

    def validate_role(self, value):
        if value == 'ADMIN':
            raise serializers.ValidationError(
                "Administrator registration is not allowed."
            )
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            email=validated_data['email'],
            password=validated_data['password'],
            role=validated_data.get('role', 'JOB_SEEKER'),
            phone_number=validated_data.get('phone_number')
        )

        return user



from .models import JobSeekerProfile


class JobSeekerProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = JobSeekerProfile
        fields = [
            'id',
            'profile_picture',
            'date_of_birth',
            'gender',
            'address',
            'city',
            'state',
            'education',
            'skills',
            'experience',
            'resume'
        ]



class CompanyProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = CompanyProfile
        fields = [
            'id',
            'company_name',
            'description',
            'location',
            'website',
            'logo',
            'created_at'
        ]
        read_only_fields = ['id', 'created_at']

class JobPostingSerializer(serializers.ModelSerializer):
    company_name = serializers.CharField(
        source='company.company_name',
        read_only=True
    )
    class Meta:
        model = JobPosting
        fields = [
            'id',
            'company',
            'company_name',
            'title',
            'description',
            'category',
            'skills',
            'experience',
            'salary_range',
            'location',
            'employment_type',
            'vacancies',
            'deadline',
            'status',
            'created_at'
       
            
            
        ]

        read_only_fields = [
    'id',
    'company',
    'status',
    'created_at'
]

class JobApplicationSerializer(serializers.ModelSerializer):

    applicant_name = serializers.CharField(
        source='applicant.username',
        read_only=True
    )

    applicant_email = serializers.EmailField(
        source='applicant.email',
        read_only=True
    )
    applicant_phone = serializers.CharField(
        source='applicant.phone_number',
        read_only=True,
        allow_null=True
    )

    applicant_address = serializers.SerializerMethodField()
    applicant_city = serializers.SerializerMethodField()
    applicant_state = serializers.SerializerMethodField()

    def get_applicant_address(self, obj):
        profile = getattr(obj.applicant, 'job_seeker_profile', None)
        return profile.address if profile else None

    def get_applicant_city(self, obj):
        profile = getattr(obj.applicant, 'job_seeker_profile', None)
        return profile.city if profile else None

    def get_applicant_state(self, obj):
        profile = getattr(obj.applicant, 'job_seeker_profile', None)
        return profile.state if profile else None    
    job_title = serializers.CharField(
    source='job.title',
    read_only=True
    )

    company_name = serializers.CharField(
    source='job.company.company_name',
    read_only=True
    )

    class Meta:
        model = JobApplication
       
        fields = [
            'id',
            'job',
            'applicant',
            'applicant_name',
            'applicant_email',
            'resume',
            'cover_letter',
            'status',
            'applied_at',
            'job_title',
            'company_name',
            'applicant_phone',
            'applicant_address',
            'applicant_city',
            'applicant_state',
        ]


        read_only_fields = [
            'id',
            'applicant',
            'status',
            'applied_at'
        ]

class JobCategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = JobCategory
        fields = [
            'id',
            'name',
            'description',
            'created_at'
        ]
        read_only_fields = ['id', 'created_at']