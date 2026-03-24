# api/models.py
from django.db import models

class ServiceCategory(models.Model):
    """For groups like 'Beach Access', 'Restaurant & Dining', etc."""
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='services/', blank=True, null=True)

    def __str__(self):
        return self.name

class Testimonial(models.Model):
    """For guest reviews."""
    guest_name = models.CharField(max_length=100)
    guest_location = models.CharField(max_length=100, blank=True)
    text = models.TextField()
    rating = models.IntegerField(choices=[(i, i) for i in range(1,6)])  # 1-5 stars
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.guest_name} - {self.rating} Stars"

class ContactMessage(models.Model):
    """For storing messages from the contact form."""
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.name} on {self.created_at:%Y-%m-%d}"