from rest_framework import serializers
from .models import PlantProduct

class PlantProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlantProduct
        # Updated field lists string array
        fields = ['id', 'name', 'common_name', 'price', 'size', 'light_requirement', 'feature', 'primary_tag', 'image']