from rest_framework.decorators import api_view, parser_classes, permission_classes
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
from django.shortcuts import get_object_or_404
from .models import PlantProduct
from .serializers import PlantProductSerializer

@api_view(['GET'])
def get_filtered_plants(request):
    queryset = PlantProduct.objects.all().order_by('-id')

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


@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def create_plant_product(request):
    """
    POST /api/plants/create/
    Creates a new plant product.
    Requires staff or superuser authentication.
    """
    if not (request.user and request.user.is_authenticated and (request.user.is_staff or request.user.is_superuser)):
        return Response(
            {"error": "Unauthorized. Staff or admin privileges required."},
            status=status.HTTP_403_FORBIDDEN
        )

    serializer = PlantProductSerializer(data=request.data)
    if serializer.is_valid():
        plant = serializer.save()
        return Response(PlantProductSerializer(plant).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def delete_plant_product(request, plant_id):
    """
    DELETE /api/plants/<int:plant_id>/delete/
    Deletes a plant product.
    Requires staff or superuser authentication.
    """
    if not (request.user and request.user.is_authenticated and (request.user.is_staff or request.user.is_superuser)):
        return Response(
            {"error": "Unauthorized. Staff or admin privileges required."},
            status=status.HTTP_403_FORBIDDEN
        )

    plant = get_object_or_404(PlantProduct, id=plant_id)
    plant_name = plant.name
    plant.delete()
    return Response(
        {"success": True, "message": f"Plant '{plant_name}' deleted successfully."},
        status=status.HTTP_200_OK
    )


@api_view(['PUT', 'PATCH'])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def update_plant_product(request, plant_id):
    """
    PUT/PATCH /api/plants/<int:plant_id>/update/
    Updates details and/or stock of an existing plant product.
    Requires staff or superuser authentication.
    """
    if not (request.user and request.user.is_authenticated and (request.user.is_staff or request.user.is_superuser)):
        return Response(
            {"error": "Unauthorized. Staff or admin privileges required."},
            status=status.HTTP_403_FORBIDDEN
        )

    plant = get_object_or_404(PlantProduct, id=plant_id)
    serializer = PlantProductSerializer(plant, data=request.data, partial=True)
    if serializer.is_valid():
        updated_plant = serializer.save()
        return Response(PlantProductSerializer(updated_plant).data, status=status.HTTP_200_OK)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
