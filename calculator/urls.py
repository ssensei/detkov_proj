from django.urls import path
from .views import index, calculate

urlpatterns = [
    path("", index),
    path("calculate/", calculate),
]