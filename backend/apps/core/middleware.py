"""
API Middleware for FitMind AI
Includes rate limiting, request logging, and security enhancements
"""

from django.core.cache import cache
from django.http import JsonResponse
from django.utils.deprecation import MiddlewareMixin
from datetime import datetime, timedelta
import hashlib


class RateLimitMiddleware(MiddlewareMixin):
    """
    Simple rate limiting middleware using Django's cache framework
    """
    
    # Rate limits per endpoint (requests per minute)
    RATE_LIMITS = {
        '/api/auth/login/': 5,  # Max 5 login attempts per minute
        '/api/auth/register/': 3,  # Max 3 registrations per minute
        '/api/chat/': 30,  # Max 30 chat messages per minute
        '/api/programs/generate/': 5,  # Max 5 program generations per minute
        'default': 60,  # Default 60 requests per minute
    }
    
    def process_request(self, request):
        # Skip rate limiting for safe methods (GET, HEAD, OPTIONS)
        if request.method in ['GET', 'HEAD', 'OPTIONS']:
            return None
        
        # Skip rate limiting for admin and authenticated staff
        if request.user.is_authenticated and request.user.is_staff:
            return None
        
        # Get client IP
        client_ip = self.get_client_ip(request)
        
        # Get rate limit for this endpoint
        path = request.path
        rate_limit = self.RATE_LIMITS.get(path, self.RATE_LIMITS['default'])
        
        # Create cache key
        cache_key = f'ratelimit:{client_ip}:{path}'
        
        # Get current count
        current_count = cache.get(cache_key, 0)
        
        # Check if rate limit exceeded
        if current_count >= rate_limit:
            return JsonResponse({
                'error': 'Rate limit exceeded',
                'message': f'Too many requests. Please try again later.',
                'retry_after': 60  # seconds
            }, status=429)
        
        # Increment counter
        cache.set(cache_key, current_count + 1, 60)  # Expire after 60 seconds
        
        return None
    
    def get_client_ip(self, request):
        """Get client IP from request"""
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip


class RequestLoggingMiddleware(MiddlewareMixin):
    """
    Log all API requests for monitoring and debugging
    """
    
    def process_request(self, request):
        request._start_time = datetime.now()
        return None
    
    def process_response(self, request, response):
        # Only log API requests
        if not request.path.startswith('/api/'):
            return response
        
        # Calculate request duration
        if hasattr(request, '_start_time'):
            duration = (datetime.now() - request._start_time).total_seconds()
        else:
            duration = 0
        
        # Log request (in production, use proper logging)
        print(f"[{datetime.now()}] {request.method} {request.path} - {response.status_code} ({duration:.3f}s)")
        
        return response


class SecurityHeadersMiddleware(MiddlewareMixin):
    """
    Add additional security headers to responses
    """
    
    def process_response(self, request, response):
        # Add security headers
        response['X-Content-Type-Options'] = 'nosniff'
        response['X-Frame-Options'] = 'DENY'
        response['X-XSS-Protection'] = '1; mode=block'
        response['Referrer-Policy'] = 'strict-origin-when-cross-origin'
        
        return response
