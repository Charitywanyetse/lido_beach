

# # views.py
# from rest_framework import viewsets
# from .models import ContactMessage
# from .serializers import ContactMessageSerializer

# class ContactMessageViewSet(viewsets.ModelViewSet):
#     queryset = ContactMessage.objects.all()
#     serializer_class = ContactMessageSerializer




from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import ServiceCategory, Testimonial, ContactMessage
from api.serializers import (
    ServiceCategorySerializer,
    TestimonialSerializer,
    ContactMessageSerializer,
)

class ServiceCategoryViewSet(viewsets.ModelViewSet):
    queryset = ServiceCategory.objects.all()
    serializer_class = ServiceCategorySerializer
    permission_classes = [permissions.AllowAny]  # Allow anyone to view

class TestimonialViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.AllowAny]

class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def create(self, request, *args, **kwargs):
        # Override to allow unauthenticated users to send messages
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
            headers=headers
        )