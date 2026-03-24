# api/admin.py
from django.contrib import admin
from .models import ServiceCategory, Testimonial, ContactMessage

admin.site.register(ServiceCategory)
admin.site.register(Testimonial)
admin.site.register(ContactMessage)