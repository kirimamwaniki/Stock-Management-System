from django.urls import path
from .views import *

urlpatterns = [
    path("parts/", partListView.as_view()),
    path("shelf/", shelfListView.as_view())
]