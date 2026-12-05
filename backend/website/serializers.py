from rest_framework import serializers
from .models import HomepageContent, HeroImage
from .models import HomepageContent, HeroImage, FeatureCard
from .models import HomepageContent, HeroImage, FeatureCard, NavigationMenu

from .models import (
    HomepageContent,
    HeroImage,
    FeatureCard,
    NavigationMenu,
    FooterContent,
    FooterLink,
    AboutPageContent,
    AboutSection,
)
class HeroImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroImage
        fields = [
            "id",
            "title",
            "image",
            "alt_text",
            "order",
        ]


class HomepageContentSerializer(serializers.ModelSerializer):
    hero_images = serializers.SerializerMethodField()

    class Meta:
        model = HomepageContent
        fields = [
            "id",
            "title",
            "subtitle",
            "description",
            "primary_button_text",
            "primary_button_link",
            "secondary_button_text",
            "secondary_button_link",
            "hero_images",
        ]

    def get_hero_images(self, obj):
        images = HeroImage.objects.filter(
            is_active=True
        ).order_by("order", "id")[:3]

        return HeroImageSerializer(
            images,
            many=True,
            context=self.context
        ).data

class FeatureCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeatureCard
        fields = [
            "id",
            "title",
            "description",
            "icon",
            "order",
        ]
class NavigationMenuSerializer(serializers.ModelSerializer):
    class Meta:
        model = NavigationMenu
        fields = ["id", "title", "link", "order"]
class FooterContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = FooterContent
        fields = [
            "id",
            "title",
            "description",
            "phone",
            "email",
            "address",
            "facebook_url",
            "instagram_url",
            "youtube_url",
            "linkedin_url",
            "copyright_text",
        ]


class FooterLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = FooterLink
        fields = [
            "id",
            "title",
            "link",
            "order",
        ]

class AboutPageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutPageContent
        fields = [
            "id",
            "title",
            "subtitle",
            "description",
            "mission",
            "vision",
            "image",
        ]


class AboutSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutSection
        fields = [
            "id",
            "title",
            "description",
            "image",
            "order",
        ]
