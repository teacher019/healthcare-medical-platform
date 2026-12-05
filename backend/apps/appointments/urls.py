from django.urls import path
from .views import (
    AppointmentListCreateView,
    DoctorAppointmentActionView,
    BookingStatusCheckView,
    DoctorDashboardView,
)

urlpatterns = [
    path(
        "",
        AppointmentListCreateView.as_view(),
        name="appointment-list-create"
    ),

    path(
        "<int:pk>/<str:action>/",
        DoctorAppointmentActionView.as_view(),
        name="doctor-appointment-action"
    ),

    path(
        "check-status/",
        BookingStatusCheckView.as_view(),
        name="booking-status-check"
    ),
    path(
    "doctor-dashboard/",
    DoctorDashboardView.as_view(),
    name="doctor-dashboard"
    ),
]
