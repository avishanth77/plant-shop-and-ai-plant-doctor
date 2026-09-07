from django.urls import path
from . import views

urlpatterns = [
    path('api/plants/', views.get_filtered_plants, name='filtered-plants'),
    path('api/plants/create/', views.create_plant_product, name='plant-create'),
    path('api/plants/<int:plant_id>/', views.get_plant_detail, name='plant-detail'),
    path('api/plants/<int:plant_id>/update/', views.update_plant_product, name='plant-update'),
    path('api/plants/<int:plant_id>/delete/', views.delete_plant_product, name='plant-delete'),
]