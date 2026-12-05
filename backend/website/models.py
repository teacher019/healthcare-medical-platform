from django.db import models

class HomepageContent(models.Model):
    title = models.CharField(max_length=200, default="Your Health, Our Priority.")
    subtitle = models.CharField(
        max_length=250,
        default="YOUR TRUSTED HEALTHCARE PARTNER"
    )
    description = models.TextField(
        default="Quality healthcare made simple. Find experienced doctors, book appointments easily, and take the first step towards a healthier life."
    )

    primary_button_text = models.CharField(
        max_length=100,
        default="Book Appointment"
    )
    primary_button_link = models.CharField(
        max_length=250,
        default="/appointment"
    )

    secondary_button_text = models.CharField(
        max_length=100,
        default="Find a Doctor"
    )
    secondary_button_link = models.CharField(
        max_length=250,
        default="/doctors"
    )

    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Homepage Content"
        verbose_name_plural = "Homepage Content"

    def __str__(self):
        return self.title


class HeroImage(models.Model):
    title = models.CharField(max_length=150)
    image = models.ImageField(upload_to="homepage/hero/")
    alt_text = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Homepage Hero Image"
        verbose_name_plural = "Homepage Hero Images"

    def __str__(self):
        return self.title

class FeatureCard(models.Model):
    title = models.CharField(max_length=150)
    description = models.TextField()
    icon = models.CharField(
        max_length=100,
        blank=True,
        help_text="Example: 👨‍⚕️ or 📅"
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Feature Card"
        verbose_name_plural = "Feature Cards"

    def __str__(self):
        return self.title

class NavigationMenu(models.Model):
    title = models.CharField(max_length=100)
    link = models.CharField(max_length=250)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Navigation Menu"
        verbose_name_plural = "Navigation Menus"

    def __str__(self):
        return self.title

class FooterContent(models.Model):
    title = models.CharField(max_length=150, default="HealthCare")
    description = models.TextField(blank=True)

    phone = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    address = models.TextField(blank=True)

    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)

    copyright_text = models.CharField(
        max_length=250,
        default="© 2026 HealthCare. All Rights Reserved."
    )

    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Footer Content"
        verbose_name_plural = "Footer Content"

    def __str__(self):
        return self.title


class FooterLink(models.Model):
    title = models.CharField(max_length=100)
    link = models.CharField(max_length=250)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Footer Link"
        verbose_name_plural = "Footer Links"

    def __str__(self):
        return self.title

class AboutPageContent(models.Model):
    title = models.CharField(
        max_length=200,
        default="About HealthCare"
    )
    subtitle = models.CharField(max_length=250, blank=True)
    description = models.TextField()

    mission = models.TextField(blank=True)
    vision = models.TextField(blank=True)

    image = models.ImageField(
        upload_to="about/",
        blank=True,
        null=True
    )

    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "About Page Content"
        verbose_name_plural = "About Page Content"

    def __str__(self):
        return self.title


class AboutSection(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()

    image = models.ImageField(
        upload_to="about/sections/",
        blank=True,
        null=True
    )

    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "About Section"
        verbose_name_plural = "About Sections"

    def __str__(self):
        return self.title
