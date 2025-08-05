from django.urls import path, include
from rest_framework import routers

from . import views

urlpatterns = [
    path('long-run-task/', views.LongRunTaskViewSet),
    path('long-run-task-polling/', views.LongRunTaskPollingViewSet)
]