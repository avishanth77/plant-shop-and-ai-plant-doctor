from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
from django.shortcuts import get_object_or_404
from .models import PlantProduct
from .serializers import PlantProductSerializer

@api_view(['GET'])
def get_filtered_plants(request):
    queryset = PlantProduct.objects.all()

    # Get search parameters
    search_query = request.GET.get('search', '')
    size_query = request.GET.get('size', '')
    light_query = request.GET.get('light', '')
    feature_query = request.GET.get('feature', '')
    sort_query = request.GET.get('sort', 'Recommended')

    # Apply search filter (checks both regular name and common botanical name)
    if search_query:
        queryset = queryset.filter(
            Q(name__icontains=search_query) | 
            Q(common_name__icontains=search_query)
        )

    # Apply size selection
    if size_query:
        queryset = queryset.filter(size__iexact=size_query)

    # Apply light requirement constraint filter
    if light_query:
        queryset = queryset.filter(light_requirement__iexact=light_query)

    # Apply special feature filter
    if feature_query:
        queryset = queryset.filter(feature__iexact=feature_query)

    # Apply sorting rules logic
    if sort_query == 'low-to-high':
        queryset = queryset.order_by('price')
    elif sort_query == 'high-to-low':
        queryset = queryset.order_by('-price')

    serializer = PlantProductSerializer(queryset, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_plant_detail(request, plant_id):
    plant = get_object_or_404(PlantProduct, id=plant_id)
    serializer = PlantProductSerializer(plant)
    return Response(serializer.data)