from django.contrib import admin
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
@admin.register(HomepageContent)
class HomepageContentAdmin(admin.ModelAdmin):
    list_display = ("title", "is_active", "updated_at")
    list_filter = ("is_active",)
    search_fields = ("title", "subtitle", "description")


@admin.register(HeroImage)
class HeroImageAdmin(admin.ModelAdmin):
    list_display = ("title", "order", "is_active")
    list_editable = ("order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("title", "alt_text")

@admin.register(FeatureCard)
class FeatureCardAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "icon",
        "order",
        "is_active",
    )

    list_editable = (
        "order",
        "is_active",
    )

    list_filter = ("is_active",)

    search_fields = (
        "title",
        "description",
    )

    ordering = ("order", "id")
@admin.register(NavigationMenu)
class NavigationMenuAdmin(admin.ModelAdmin):
    list_display = ("title", "link", "order", "is_active")
    list_editable = ("order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("title", "link")
    ordering = ("order", "id")
@admin.register(FooterContent)
class FooterContentAdmin(admin.ModelAdmin):
    list_display = ("title", "phone", "email", "is_active")
    list_filter = ("is_active",)
    search_fields = ("title", "email", "phone")


@admin.register(FooterLink)
class FooterLinkAdmin(admin.ModelAdmin):
    list_display = ("title", "link", "order", "is_active")
    list_editable = ("order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("title", "link")
    ordering = ("order", "id")
@admin.register(AboutPageContent)
class AboutPageContentAdmin(admin.ModelAdmin):
    list_display = ("title", "is_active", "updated_at")
    list_filter = ("is_active",)
    search_fields = ("title", "subtitle")


@admin.register(AboutSection)
class AboutSectionAdmin(admin.ModelAdmin):
    list_display = ("title", "order", "is_active")
    list_editable = ("order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("title", "description")
    ordering = ("order", "id")