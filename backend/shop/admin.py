from django.contrib import admin
from .models import PlantProduct

@admin.register(PlantProduct)
class PlantProductAdmin(admin.ModelAdmin):
    # What columns show up in the Django admin table list view
    list_display = ('name', 'common_name', 'price', 'size', 'light_requirement', 'feature')
    
    # Clickable search parameters sidebar filters
    list_filter = ('size', 'light_requirement', 'feature')
    
    # Active search capabilities for fast querying inside admin dashboard panels
    search_fields = ('name', 'common_name')
    
    # Sets default sorting orders
    ordering = ('name',)