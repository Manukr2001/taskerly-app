import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth import get_user_model
from apps.projects.models import Project
from apps.tasks.models import Task
from django.utils import timezone
from datetime import timedelta

User = get_user_model()

def seed():
    Task.objects.all().delete()
    Project.objects.all().delete()
    User.objects.all().delete()

    print('Creating users...')

    manu = User.objects.create_superuser(
        'manu', 'manu@taskerly.com', 'manu123',
        first_name='Manu', last_name='Kumar', role='ADMIN'
    )

    anjali = User.objects.create_user('anjali', 'anjali@taskerly.com', 'anjali123', first_name='Anjali', last_name='Sharma', role='MEMBER')
    arjun = User.objects.create_user('arjun', 'arjun@taskerly.com', 'arjun123', first_name='Arjun', last_name='Verma', role='MEMBER')
    neha = User.objects.create_user('neha', 'neha@taskerly.com', 'neha123', first_name='Neha', last_name='Patel', role='MEMBER')
    rahul = User.objects.create_user('rahul', 'rahul@taskerly.com', 'rahul123', first_name='Rahul', last_name='Tiwari', role='MEMBER')
    priya = User.objects.create_user('priya', 'priya@taskerly.com', 'priya123', first_name='Priya', last_name='Joshi', role='MEMBER')
    akash = User.objects.create_user('akash', 'akash@taskerly.com', 'akash123', first_name='Akash', last_name='Gupta', role='MEMBER')
    sneha = User.objects.create_user('sneha', 'sneha@taskerly.com', 'sneha123', first_name='Sneha', last_name='Mishra', role='MEMBER')
    vikas = User.objects.create_user('vikas', 'vikas@taskerly.com', 'vikas123', first_name='Vikas', last_name='Saxena', role='MEMBER')
    rohit = User.objects.create_user('rohit', 'rohit@taskerly.com', 'rohit123', first_name='Rohit', last_name='Kumar', role='MEMBER')
    ishita = User.objects.create_user('ishita', 'ishita@taskerly.com', 'ishita123', first_name='Ishita', last_name='Rai', role='MEMBER')
    kavya = User.objects.create_user('kavya', 'kavya@taskerly.com', 'kavya123', first_name='Kavya', last_name='Nair', role='MEMBER')
    sanjay = User.objects.create_user('sanjay', 'sanjay@taskerly.com', 'sanjay123', first_name='Sanjay', last_name='Mehta', role='MEMBER')

    print('Creating projects...')

    bharat_connect = Project.objects.create(
        title='BharatConnect',
        description='Unified telecom and digital services platform for Indian users with rural connectivity features.',
        status='ACTIVE',
        deadline=timezone.now().date() + timedelta(days=90),
        created_by=manu,
    )
    bharat_connect.members.add(anjali, arjun, neha, rahul, priya)

    agrismart = Project.objects.create(
        title='AgriSmart',
        description='Smart farming management app for crop planning, weather alerts, and supply-chain coordination.',
        status='ACTIVE',
        deadline=timezone.now().date() + timedelta(days=75),
        created_by=manu,
    )
    agrismart.members.add(akash, sneha, vikas, rohit)

    edupath = Project.objects.create(
        title='EduPath',
        description='Education portal for tuition, live classes, and performance tracking across schools.',
        status='ON_HOLD',
        deadline=timezone.now().date() + timedelta(days=60),
        created_by=manu,
    )
    edupath.members.add(ishita, kavya, sanjay, arjun)

    healthsewa = Project.objects.create(
        title='HealthSewa',
        description='Healthcare coordination platform for telemedicine, appointment booking, and digital health records.',
        status='ACTIVE',
        deadline=timezone.now().date() + timedelta(days=120),
        created_by=manu,
    )
    healthsewa.members.add(priya, vikas, neha, rohit)

    print('Creating tasks...')

    Task.objects.create(
        title='Design BharatConnect onboarding flow',
        description='Create wireframes and user flows for farmer and student onboarding.',
        priority='HIGH',
        status='IN_PROGRESS',
        due_date=timezone.now().date() + timedelta(days=12),
        project=bharat_connect,
        assigned_to=anjali,
    )
    Task.objects.create(
        title='Implement rural SMS gateway',
        description='Build SMS fallback delivery for low-data regions.',
        priority='HIGH',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=20),
        project=bharat_connect,
        assigned_to=arjun,
    )
    Task.objects.create(
        title='Set up analytics dashboard',
        description='Add regional adoption metrics and user reports.',
        priority='MEDIUM',
        status='IN_PROGRESS',
        due_date=timezone.now().date() + timedelta(days=8),
        project=bharat_connect,
        assigned_to=neha,
    )
    Task.objects.create(
        title='Review accessibility compliance',
        description='Ensure mobile UI meets WCAG standards.',
        priority='LOW',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=18),
        project=bharat_connect,
        assigned_to=manu,
    )

    Task.objects.create(
        title='Build field agent mobile module',
        description='Create app screens for field surveyors and crop inspectors.',
        priority='HIGH',
        status='IN_PROGRESS',
        due_date=timezone.now().date() + timedelta(days=14),
        project=agrismart,
        assigned_to=akash,
    )
    Task.objects.create(
        title='Integrate weather APIs',
        description='Add local weather forecasting and alert notifications.',
        priority='MEDIUM',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=10),
        project=agrismart,
        assigned_to=sneha,
    )
    Task.objects.create(
        title='Configure marketplace partner portal',
        description='Enable farmers to connect with buyers and suppliers.',
        priority='HIGH',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=22),
        project=agrismart,
        assigned_to=vikas,
    )
    Task.objects.create(
        title='Fix report export bugs',
        description='Correct CSV export formatting for crop summaries.',
        priority='LOW',
        status='COMPLETED',
        due_date=timezone.now().date() - timedelta(days=2),
        project=agrismart,
        assigned_to=rohit,
    )

    Task.objects.create(
        title='Create EduPath course library',
        description='Add course categories and video upload features.',
        priority='HIGH',
        status='IN_PROGRESS',
        due_date=timezone.now().date() + timedelta(days=16),
        project=edupath,
        assigned_to=ishita,
    )
    Task.objects.create(
        title='Add exam preparation tracker',
        description='Build student progress and milestone tracking dashboards.',
        priority='MEDIUM',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=12),
        project=edupath,
        assigned_to=kavya,
    )
    Task.objects.create(
        title='Implement live class scheduling',
        description='Support webinars, reminders and calendar sync.',
        priority='HIGH',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=24),
        project=edupath,
        assigned_to=sanjay,
    )
    Task.objects.create(
        title='Review student feedback',
        description='Collect and summarize early user feedback for improvements.',
        priority='LOW',
        status='COMPLETED',
        due_date=timezone.now().date() - timedelta(days=1),
        project=edupath,
        assigned_to=arjun,
    )

    Task.objects.create(
        title='Launch telemedicine booking flow',
        description='Build doctor appointment and consultation screens.',
        priority='HIGH',
        status='IN_PROGRESS',
        due_date=timezone.now().date() + timedelta(days=19),
        project=healthsewa,
        assigned_to=priya,
    )
    Task.objects.create(
        title='Create health record vault',
        description='Secure patient records with encryption.',
        priority='HIGH',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=28),
        project=healthsewa,
        assigned_to=vikas,
    )
    Task.objects.create(
        title='Integrate pharmacy delivery partner',
        description='Connect medication orders to delivery APIs.',
        priority='MEDIUM',
        status='TODO',
        due_date=timezone.now().date() + timedelta(days=26),
        project=healthsewa,
        assigned_to=neha,
    )
    Task.objects.create(
        title='Audit patient privacy settings',
        description='Verify consent screens and data sharing controls.',
        priority='LOW',
        status='COMPLETED',
        due_date=timezone.now().date() - timedelta(days=4),
        project=healthsewa,
        assigned_to=rohit,
    )

    print('=' * 55)
    print('SEED DATA CREATED SUCCESSFULLY!')
    print('=' * 55)
    print()
    print('CREDENTIALS:')
    print('-' * 55)
    print(f"{'Username':<15} {'Name':<20} {'Password':<15} {'Role'}")
    print('-' * 55)
    print(f"{'manu':<15} {'Manu Kumar':<20} {'manu123':<15} ADMIN")
    print(f"{'anjali':<15} {'Anjali Sharma':<20} {'anjali123':<15} MEMBER")
    print(f"{'arjun':<15} {'Arjun Verma':<20} {'arjun123':<15} MEMBER")
    print(f"{'neha':<15} {'Neha Patel':<20} {'neha123':<15} MEMBER")
    print(f"{'rahul':<15} {'Rahul Tiwari':<20} {'rahul123':<15} MEMBER")
    print(f"{'priya':<15} {'Priya Joshi':<20} {'priya123':<15} MEMBER")
    print(f"{'akash':<15} {'Akash Gupta':<20} {'akash123':<15} MEMBER")
    print(f"{'sneha':<15} {'Sneha Mishra':<20} {'sneha123':<15} MEMBER")
    print(f"{'vikas':<15} {'Vikas Saxena':<20} {'vikas123':<15} MEMBER")
    print(f"{'rohit':<15} {'Rohit Kumar':<20} {'rohit123':<15} MEMBER")
    print(f"{'ishita':<15} {'Ishita Rai':<20} {'ishita123':<15} MEMBER")
    print(f"{'kavya':<15} {'Kavya Nair':<20} {'kavya123':<15} MEMBER")
    print(f"{'sanjay':<15} {'Sanjay Mehta':<20} {'sanjay123':<15} MEMBER")
    print('-' * 55)
    print()
    print('PROJECTS:')
    print('  - BharatConnect (Telecom services)')
    print('  - AgriSmart (Smart farming)')
    print('  - EduPath (Education portal)')
    print('  - HealthSewa (Healthcare platform)')
    print('-' * 55)

if __name__ == '__main__':
    seed()
