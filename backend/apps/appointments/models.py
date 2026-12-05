import uuid
from django.conf import settings
from django.db import models


class Appointment(models.Model):

    class Status(models.TextChoices):
        PENDING = "PENDING", "Pending"
        CONFIRMED = "CONFIRMED", "Confirmed"
        COMPLETED = "COMPLETED", "Completed"
        CANCELLED = "CANCELLED", "Cancelled"
        REJECTED = "REJECTED", "Rejected"

    booking_id = models.UUIDField(
        null=True,
        blank=True,
        unique=True,
        editable=False
    )

    patient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="patient_appointments"
    )

    patient_name = models.CharField(max_length=150)
    patient_phone = models.CharField(max_length=20)

    doctor = models.ForeignKey(
        "doctors.DoctorProfile",
        on_delete=models.CASCADE,
        related_name="appointments"
    )

    appointment_date = models.DateField()
    appointment_time = models.TimeField()

    reason = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING
    )

    created_at = models.DateTimeField(auto_now_add=True)
    def save(self, *args, **kwargs):
        if not self.booking_id:
            self.booking_id = uuid.uuid4()

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.patient_name} - {self.doctor.user.username}"
