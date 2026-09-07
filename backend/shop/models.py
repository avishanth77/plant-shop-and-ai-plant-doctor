from django.db import models

class PlantProduct(models.Model):
    SIZE_CHOICES = [
        ('Small', 'Small'),
        ('Medium', 'Medium'),
        ('Large', 'Large'),
    ]

    LIGHT_CHOICES = [
        ('Low Light', 'Low Light'),
        ('Bright Light', 'Bright Light'),
    ]

    FEATURE_CHOICES = [
        ('Pet Friendly', 'Pet Friendly'),
        ('Air Purifying', 'Air Purifying'),
    ]

    TAG_CHOICES = [
        ('Low Light', 'Low Light'),
        ('Bright Light', 'Bright Light'),
        ('Pet Friendly', 'Pet Friendly'),
        ('Air Purifying', 'Air Purifying'),
        ('Beginner Friendly', 'Beginner Friendly'),
    ]

    name = models.CharField(max_length=100)
    common_name = models.CharField(max_length=150)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    stock = models.PositiveIntegerField(default=10)
    size = models.CharField(max_length=20, choices=SIZE_CHOICES, default='Medium')
    light_requirement = models.CharField(max_length=50, choices=LIGHT_CHOICES, default='Low Light')
    feature = models.CharField(max_length=50, choices=FEATURE_CHOICES, default='Air Purifying')
    primary_tag = models.CharField(max_length=50, choices=TAG_CHOICES, default='Low Light')
    
    # CHANGED: Swapped URLField for ImageField
    image = models.ImageField(upload_to='plants/', default='plants/default.jpg')

    def __str__(self):
        return self.name