"""
Health Check and Status API Views
"""

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.db import connection
from django.core.cache import cache
from django.conf import settings
import os


@api_view(['GET'])
@permission_classes([AllowAny])
def api_home(request):
    """
    API home endpoint
    Returns welcome message and links to documentation
    """
    return Response({
        'message': 'Welcome to FitMind AI API',
        'version': '1.0.0',
        'documentation': '/api/docs/',
        'health': '/api/health/',
        'info': '/api/info/',
    })



@api_view(['GET'])
@permission_classes([AllowAny])
def health_check(request):
    """
    Health check endpoint for monitoring
    Returns system status and component health
    """
    
    health_status = {
        'status': 'healthy',
        'timestamp': '2025-12-04T11:41:05+01:00',
        'version': '1.0.0',
        'components': {}
    }
    
    # Check database
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        health_status['components']['database'] = 'healthy'
    except Exception as e:
        health_status['components']['database'] = f'unhealthy: {str(e)}'
        health_status['status'] = 'degraded'
    
    # Check cache
    try:
        cache_key = 'health_check_test'
        cache.set(cache_key, 'test', 10)
        cache_value = cache.get(cache_key)
        if cache_value == 'test':
            health_status['components']['cache'] = 'healthy'
        else:
            health_status['components']['cache'] = 'unhealthy: cache not working'
            health_status['status'] = 'degraded'
    except Exception as e:
        health_status['components']['cache'] = f'unhealthy: {str(e)}'
        health_status['status'] = 'degraded'
    
    # Check OpenAI API key
    if settings.OPENAI_API_KEY and settings.OPENAI_API_KEY.strip():
        health_status['components']['openai'] = 'configured'
    else:
        health_status['components']['openai'] = 'not configured'
        health_status['status'] = 'degraded'
    
    # Return appropriate status code
    status_code = 200 if health_status['status'] == 'healthy' else 503
    
    return Response(health_status, status=status_code)


@api_view(['GET'])
@permission_classes([AllowAny])
def api_info(request):
    """
    API information endpoint
    Returns API version, documentation links, and available endpoints
    """
    
    return Response({
        'name': 'FitMind AI API',
        'version': '1.0.0',
        'description': 'AI-powered fitness coaching platform API',
        'documentation': '/api/docs/',
        'endpoints': {
            'health': '/api/health/',
            'info': '/api/info/',
            'auth': {
                'login': '/api/auth/login/',
                'register': '/api/auth/register/',
                'refresh': '/api/auth/token/refresh/',
                'profile': '/api/auth/profile/',
            },
            'chat': {
                'conversations': '/api/chat/conversations/',
                'messages': '/api/chat/messages/',
                'websocket': 'ws://localhost:8001/ws/chat/',
            },
        },
        'features': [
            'JWT Authentication',
            'Real-time Chat (WebSocket)',
            'AI-powered Program Generation',
            'Nutrition Planning',
            'Performance Analytics',
        ],
    })
