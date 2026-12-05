
from django.contrib import admin
from django.urls import path, include

from django.conf import settings
from django.conf.urls.static import static

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    # Django Admin
    path("admin/", admin.site.urls),

    # JWT Authentication
    path(
        "api/auth/token/",
        TokenObtainPairView.as_view(),
        name="token_obtain_pair"
    ),
    path(
        "api/auth/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh"
    ),

    # Appointment API
    path(
        "api/appointments/",
        include("apps.appointments.urls")
    ),

    # Homepage Content API
    path(
        "api/website/",
        include("website.urls")
    ),
    path("api/doctors/", include("apps.doctors.urls")),
    # Account API
    path(
        "api/accounts/",
        include("apps.accounts.urls")
    ),
]

# Media files (uploaded images)
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )
