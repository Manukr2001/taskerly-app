#!/usr/bin/env python
import os
import sys
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

username = 'manu'
email = 'manu@taskerly.com'
password = 'manu123'
first_name = 'Manu'
last_name = 'Kumar'

try:
    user = User.objects.get(username=username)
    user.email = email
    user.first_name = first_name
    user.last_name = last_name
    user.role = 'ADMIN'
    user.is_staff = True
    user.is_superuser = True
    user.set_password(password)
    user.save()
    print(f'✓ Updated existing superuser: {user.username}')
except User.DoesNotExist:
    user = User.objects.create_superuser(
        username, email, password,
        first_name=first_name, 
        last_name=last_name, 
        role='ADMIN'
    )
    print(f'✓ Created new superuser: {user.username}')

print(f'✓ User Details:')
print(f'  - Username: {user.username}')
print(f'  - Email: {user.email}')
print(f'  - Name: {user.first_name} {user.last_name}')
print(f'  - Role: {user.role}')
print(f'  - is_superuser: {user.is_superuser}')
print(f'  - is_staff: {user.is_staff}')
