from django.urls import path

from .views import (
    homepage_content,
    feature_cards,
    navigation_menus,
    footer_content,
    footer_links,
    about_page_content,
    about_sections,
)

urlpatterns = [
    path("homepage/", homepage_content, name="homepage-content"),
    path("features/", feature_cards, name="feature-cards"),
    path("navigation/", navigation_menus, name="navigation-menus"),
    path("footer/", footer_content, name="footer-content"),
    path("footer-links/", footer_links, name="footer-links"),
    path("about/", about_page_content, name="about-page"),
    path("about-sections/", about_sections, name="about-sections"),
]