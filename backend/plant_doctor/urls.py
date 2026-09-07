from django.urls import path
from . import views

urlpatterns = [
    path('api/plant-doctor/analyze/', views.analyze_plant_image_view, name='plant-doctor-analyze'),
    path('api/plant-doctor/chat/', views.plant_doctor_chat_view, name='plant-doctor-chat'),
]
