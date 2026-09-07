from rest_framework import serializers
from .models import PlantProduct

class PlantProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlantProduct
        fields = [
            'id', 'name', 'common_name', 'price', 'stock',
            'size', 'light_requirement', 'feature', 'primary_tag', 'image'
        ]
        extra_kwargs = {
            'image': {'required': False}
        }