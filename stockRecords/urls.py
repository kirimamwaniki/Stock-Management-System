from django.urls import path
from .views import *
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    #token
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
        "users/create/",
        create_user
    ),

    path(
        "users/",
        get_users
    ),

    path(
        "users/<int:id>/",
        update_user
    ),

    path(
        "deleteUser/<str:pk>/",
        delete_user
    ),

    path(
        "passChange/<str:pk>/",
        password_request
    ),


#part
    path(
        "products/",
        get_parts
    ),

    path("part/",
        post_part
    ),

    path(
    "product/<str:pk>/",
    update_part
    ),

    path(
        "delete/<str:pk>/",
        delete_part
    ),

    path("patch_part/<str:pk>/",
        patch_part
    ),



#company
    path("company/",
        get_company
    ),

    path(
        "postCompany/",
        post_company
    ),

    path(
        "updateCompany/<str:pk>/",
        update_company
    ),

    path("deleteCompany/<str:pk>/",
        delete_company
    ),




#floor
    path("floor/",
        get_floor
    ),

    path("floor/<int:floor_no>",
            get_floorBoxes
    ),

    path("postFloor/",
        post_floor
    ),


#Box
    path("box/", 
         get_box
    ),

    path("postBox/",
         post_box),

    path("deleteBox/<str:box>/",
         delete_box),


#cases
    path(
        "case/", 
        get_caseNo
        ),

    path(
        "add_case/",
        post_caseNo
    ),
        
    path("Delete/<str:pk>/", 
         delete_case),

    
]