from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import DoctorProfile
from .serializers import DoctorProfileSerializer


class DoctorListAPIView(generics.ListAPIView):
    queryset = DoctorProfile.objects.select_related("user").all()
    serializer_class = DoctorProfileSerializer
    permission_classes = [AllowAny]


class DoctorDetailAPIView(generics.RetrieveAPIView):
    queryset = DoctorProfile.objects.select_related("user").all()
    serializer_class = DoctorProfileSerializer
    permission_classes = [AllowAny]