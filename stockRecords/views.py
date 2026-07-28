from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes
from django.shortcuts import render
from rest_framework.generics import *
from .models import *
from .serializers import *
from django.http import JsonResponse
from rest_framework.response import Response
from rest_framework.decorators import api_view


def test_api(response):
    return JsonResponse(
        {
            "message" : "Hello from Django"
        }
    )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user(request):
    print("Authenticated user:", request.user)
    print("Authenticated:", request.user.is_authenticated)
    
    return Response({
        "username": request.user.username,
        "role": request.user.profile.role
    })

#parts
@api_view(['GET'])
def get_parts(request):
    if request.method == 'GET':

        parts = Part.objects.all()

        serializer = partSerializer(
            parts,
            many=True
        )

        return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def post_part(request):
    if request.user.profile.role != 'admin':
        return Response(
            {"error: not authorised"},
            status=403
        )

    if request.method == 'POST':

        serializer = partSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=201
            )

        print(serializer.errors)
        return Response(
            serializer.errors,
            status=400
        )
    
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_part(request, pk):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    try:
        part_obj = Part.objects.get(partNo = pk)

    except Part.DoesNotExist:
        return Response (status=404)
    
    serializer = partSerializer(
        part_obj,
        data = request.data,
        partial = True
    )

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(
        serializer.errors,
        status=400
    )

@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def patch_part(request, pk):
    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    try:
        part_obj = Part.objects.get(partNo = pk)

    except Part.DoesNotExist:
        return Response (status=404)

    serializer = partSerializer(
        part_obj,
        data = request.data,
        partial = True
    )

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(
        serializer.errors,
        status=400
    )
    

    
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_part(request, pk):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    try:
        part_obj = Part.objects.get(partNo = pk)

    except Part.DoesNotExist:
        return Response(
            "Part not found",
            status=404
        )
    
    part_obj.delete()

    return Response(
        "part deleted successfully",
        status=204
    )



# Cases
@api_view(['GET'])
def get_caseNo(request):

    cases = Case_no.objects.all()

    serializer = caseSerializer(
        cases,
        many = True
    )

    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def post_caseNo(request):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    serializer = caseSerializer(
        data = request.data
    )

    if serializer.is_valid():

        serializer.save()

        return Response(
            serializer.data,
            status=201
        )
    
    print(serializer.errors)
    return Response(
        serializer.errors,
        status=400
    )

@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_case (request, pk):

    if request.user.profile.role != "admin":
        return Response(
            {"error: not authorised"},
            status=403
        )
    
    try:
        case_obj = Case_no.objects.get(caseNo = pk)

    except Case_no.DoesNotExist:
        return Response(
            "Part not found",
            status=404
        )
    
    case_obj.delete()

    return Response(
        "case deleted successfuly",
        status = 204
    )


#Shelves
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def get_shelf(request):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    shelves = Shelf.objects.all()

    if request.method == 'GET':
        serializer = shelfSerializer(
            shelves,
            many = True
        )

        return Response(serializer.data)
    
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def post_shelf(request):
    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    if request.method == 'POST':
    
        serializer = shelfSerializer(
            data = request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=201
            )

        print(serializer.errors)
        return Response(
            serializer.errors,
            status=400
        )

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_shelf(request, shelf):
    
    if request.user.profile.role != "admin":
        return Response(
            {"error: not authorised"},
            status=403
        )

    try:
        shelf_obj = Shelf.objects.get(shelfNo = shelf)

    except Shelf.DoesNotExist:
        return Response(
            "Part not found",
            status=404
        )

    shelf_obj.delete()

    return Response(
        "shelf deleted successfuly",
        status = 204
    )

#floors
@api_view(["GET"])
def get_floor(request):
    
    floor = Floor.objects.all()

    if request.method == "GET":
        serializer = floorSerializer(
            floor,
            many=True
        )

        return Response(serializer.data)

@api_view(["GET"])
def get_floorShelves(request, floor_no):
    
    floor = get_object_or_404(Floor, floor_no=floor_no)
    serializer = floorSerializer(floor)
    return Response(serializer.data)