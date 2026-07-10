from django.urls import path
from .views import *
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path(
        'token/',
        TokenObtainPairView.as_view(),
    ),
    path(
        'token/refresh/',
        TokenRefreshView.as_view(),
    ),

    path(
        "user/",
        get_user
    ),

    path(
        "productList/",
        display_parts
    ),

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
    ),

    path("auth-test/", auth_test),
]