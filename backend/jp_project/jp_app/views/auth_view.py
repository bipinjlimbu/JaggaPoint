from datetime import timedelta
from django.conf import settings
from django.contrib.auth import authenticate
from django.contrib.auth.hashers import make_password, check_password
from django.middleware.csrf import get_token
from rest_framework import status
from rest_framework.authentication import CSRFCheck
from rest_framework.decorators import api_view, permission_classes
from django.views.decorators.csrf import ensure_csrf_cookie
from django.utils import timezone
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
from rest_framework_simplejwt.serializers import TokenRefreshSerializer
from rest_framework_simplejwt.tokens import RefreshToken
from PIL import Image
from ..email_service import send_email, welcome_email
from ..models import User, Notification
from ..serializers import UserSerializer
import hashlib
import secrets
import re

def set_auth_cookies(response, access_token, refresh_token=None):
    secure_cookie = not settings.DEBUG
    access_lifetime = settings.SIMPLE_JWT.get('ACCESS_TOKEN_LIFETIME', timedelta(minutes=5))
    refresh_lifetime = settings.SIMPLE_JWT.get('REFRESH_TOKEN_LIFETIME', timedelta(days=1))

    response.set_cookie(key='access_token', value=access_token, httponly=True, secure=secure_cookie, samesite='Lax', max_age=int(access_lifetime.total_seconds()), path='/')

    if refresh_token is not None:
        response.set_cookie(key='refresh_token', value=refresh_token, httponly=True, secure=secure_cookie, samesite='Lax', max_age=int(refresh_lifetime.total_seconds()), path='/')


def set_csrf_cookie(request, response):
    csrf_token = get_token(request._request)
    response.set_cookie(key='csrftoken', value=csrf_token, httponly=False, secure=not settings.DEBUG, samesite='Lax', path='/')


def enforce_csrf(request):
    def dummy_get_response(django_request):
        return None

    django_request = request._request
    check = CSRFCheck(dummy_get_response)
    check.process_request(django_request)
    reason = check.process_view(django_request, None, (), {})

    if reason:
        raise PermissionDenied(f'CSRF Failed: {reason}')
    
def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {'refresh': str(refresh), 'access': str(refresh.access_token)}

@ensure_csrf_cookie
@api_view(['GET'])
@permission_classes([AllowAny])
def csrf_token_view(request):
    return Response({'message': 'CSRF cookie set.'}, status=status.HTTP_200_OK)

