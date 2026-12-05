from rest_framework import serializers
from .models import Appointment


class AppointmentSerializer(serializers.ModelSerializer):

    doctor_name = serializers.SerializerMethodField()

    def get_doctor_name(self, obj):
        return obj.doctor.user.get_full_name() or obj.doctor.user.username

    class Meta:
        model = Appointment

        fields = [
            "id",
            "booking_id",
            "patient",
            "patient_name",
            "patient_phone",
            "doctor",
            "doctor_name",
            "appointment_date",
            "appointment_time",
            "reason",
            "status",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "booking_id",
            "patient",
            "status",
            "created_at",
        ]
