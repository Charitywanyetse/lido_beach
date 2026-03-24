from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ServiceCategoryViewSet, TestimonialViewSet, ContactMessageViewSet

router = DefaultRouter()
router.register(r'service-categories', ServiceCategoryViewSet)
router.register(r'testimonials', TestimonialViewSet)
router.register(r'contact-messages', ContactMessageViewSet)

urlpatterns = [
    path('', include(router.urls)),
]