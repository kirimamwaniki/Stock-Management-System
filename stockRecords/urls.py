from django.urls import path
from .views import *

urlpatterns = [
    path(
        "products/",
        get_parts
    ),
    path("shelf/", 
         get_shelf
        ),

    path(
        "case/", 
        get_caseNo
        ),

    path(
        "add_case/",
        update_caseNo
    ),
        
    path("test/", test_api),

    path(
    "products/<str:pk>/",
    update_part
    ),

    path(
        "delete/<str:pk>/",
        delete_part
    )
]