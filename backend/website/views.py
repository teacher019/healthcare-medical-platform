from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import HomepageContent
from .serializers import HomepageContentSerializer
from .models import HomepageContent, FeatureCard
from .serializers import (
    HomepageContentSerializer,
    FeatureCardSerializer,
)
from .models import HomepageContent, FeatureCard, NavigationMenu
from .serializers import (
    HomepageContentSerializer,
    FeatureCardSerializer,
    NavigationMenuSerializer,
)
from .models import (
    HomepageContent,
    FeatureCard,
    NavigationMenu,
    FooterContent,
    FooterLink,
    AboutPageContent,
    AboutSection,
)

from .serializers import (
    HomepageContentSerializer,
    FeatureCardSerializer,
    NavigationMenuSerializer,
    FooterContentSerializer,
    FooterLinkSerializer,
    AboutPageContentSerializer,
    AboutSectionSerializer,
)
@api_view(["GET"])
@permission_classes([AllowAny])
def homepage_content(request):
    content = HomepageContent.objects.filter(
        is_active=True
    ).first()

    if not content:
        return Response(
            {"detail": "Homepage content is not configured."},
            status=404
        )

    serializer = HomepageContentSerializer(
        content,
        context={"request": request}
    )

    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([AllowAny])
def feature_cards(request):
    cards = FeatureCard.objects.filter(
        is_active=True
    ).order_by("order", "id")

    serializer = FeatureCardSerializer(
        cards,
        many=True
    )

    return Response(serializer.data)
@api_view(["GET"])
@permission_classes([AllowAny])
def navigation_menus(request):
    menus = NavigationMenu.objects.filter(
        is_active=True
    ).order_by("order", "id")

    serializer = NavigationMenuSerializer(menus, many=True)
    return Response(serializer.data)
@api_view(["GET"])
@permission_classes([AllowAny])
def footer_content(request):
    content = FooterContent.objects.filter(is_active=True).first()

    if not content:
        return Response(
            {"detail": "Footer content is not configured."},
            status=404
        )

    serializer = FooterContentSerializer(content)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([AllowAny])
def footer_links(request):
    links = FooterLink.objects.filter(
        is_active=True
    ).order_by("order", "id")

    serializer = FooterLinkSerializer(links, many=True)
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([AllowAny])
def about_page_content(request):
    content = AboutPageContent.objects.filter(
        is_active=True
    ).first()

    if not content:
        return Response(
            {"detail": "About page content is not configured."},
            status=404
        )

    serializer = AboutPageContentSerializer(
        content,
        context={"request": request}
    )
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([AllowAny])
def about_sections(request):
    sections = AboutSection.objects.filter(
        is_active=True
    ).order_by("order", "id")

    serializer = AboutSectionSerializer(
        sections,
        many=True,
        context={"request": request}
    )
    return Response(serializer.data)
