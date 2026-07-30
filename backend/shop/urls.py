from django.urls import path
from . import views

urlpatterns = [
    path('api/plants/', views.get_filtered_plants, name='filtered-plants'),
    path('api/plants/<int:plant_id>/', views.get_plant_detail, name='plant-detail'),
]