from django.urls import path
from .views import *

urlpatterns = [
    path(
        "products/",
        get_parts
    ),
    path("shelf/", shelfListView.as_view()),
    path("case/", caseListView.as_view()),
    path("test/", test_api)
]