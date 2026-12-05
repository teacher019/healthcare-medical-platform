from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Appointment
from .serializers import AppointmentSerializer


class AppointmentListCreateView(generics.ListCreateAPIView):

    serializer_class = AppointmentSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [AllowAny()]

        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user

        if not user.is_authenticated:
            return Appointment.objects.none()

        if user.role == "ADMIN":
            return Appointment.objects.all()

        if user.role == "DOCTOR":
            return Appointment.objects.filter(
                doctor__user=user
            )

        return Appointment.objects.filter(patient=user)

    def perform_create(self, serializer):
        user = self.request.user

        if user.is_authenticated and user.role == "PATIENT":
            serializer.save(patient=user)
        else:
            serializer.save(patient=None)


class DoctorAppointmentActionView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk, action):

        user = request.user

        if user.role != "DOCTOR":
            return Response(
                {"detail": "Only doctors can perform this action."},
                status=status.HTTP_403_FORBIDDEN
            )

        try:
            appointment = Appointment.objects.get(
                pk=pk,
                doctor__user=user
            )
        except Appointment.DoesNotExist:
            return Response(
                {"detail": "Appointment not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if appointment.status != Appointment.Status.PENDING:
            return Response(
                {"detail": "Only pending appointments can be updated."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if action == "approve":
            appointment.status = Appointment.Status.CONFIRMED

        elif action == "reject":
            appointment.status = Appointment.Status.REJECTED

        else:
            return Response(
                {"detail": "Invalid action."},
                status=status.HTTP_400_BAD_REQUEST
            )

        appointment.save(update_fields=["status"])

        return Response(
            AppointmentSerializer(appointment).data,
            status=status.HTTP_200_OK
        )

class BookingStatusCheckView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        booking_id = request.query_params.get("booking_id")
        phone = request.query_params.get("phone")

        if not booking_id or not phone:
            return Response(
                {"detail": "Booking ID and phone number are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            appointment = Appointment.objects.get(
                booking_id=booking_id,
                patient_phone=phone
            )
        except (Appointment.DoesNotExist, ValueError):
            return Response(
                {"detail": "No appointment found. Please check your details."},
                status=status.HTTP_404_NOT_FOUND
            )
        return Response({
            "booking_id": str(appointment.booking_id),
            "patient_name": appointment.patient_name,
            "doctor_name": (
                appointment.doctor.user.get_full_name()
                or appointment.doctor.user.username
            ),
            "appointment_date": appointment.appointment_date,
            "appointment_time": appointment.appointment_time,
            "status": appointment.status,
        })

class DoctorDashboardView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        if user.role != "DOCTOR":
            return Response(
                {"detail": "Only doctors can access this dashboard."},
                status=status.HTTP_403_FORBIDDEN
            )

        appointments = Appointment.objects.filter(
            doctor__user=user
        ).select_related("doctor__user").order_by(
            "-appointment_date", "-appointment_time"
        )

        dashboard_data = {
            "doctor_name": user.get_full_name() or user.username,
            "total_appointments": appointments.count(),
            "pending_appointments": appointments.filter(
                status=Appointment.Status.PENDING
            ).count(),
            "confirmed_appointments": appointments.filter(
                status=Appointment.Status.CONFIRMED
            ).count(),
            "completed_appointments": appointments.filter(
                status=Appointment.Status.COMPLETED
            ).count(),
            "rejected_appointments": appointments.filter(
                status=Appointment.Status.REJECTED
            ).count(),
            "cancelled_appointments": appointments.filter(
                status=Appointment.Status.CANCELLED
            ).count(),
            "appointments": AppointmentSerializer(
                appointments, many=True
            ).data,
        }
        return Response(dashboard_data)