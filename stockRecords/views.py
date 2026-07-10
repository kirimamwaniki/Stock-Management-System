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


@api_view(['GET'])
def display_parts(request):
    parts = part.objects.all()

    serializer = partSerializer(
        parts,
        many = True
    )

    return Response(serializer.data)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def get_parts(request):
    if request.method == 'GET':

        parts = part.objects.all()

        serializer = partSerializer(
            parts,
            many=True
        )

        return Response(serializer.data)

    elif request.method == 'POST':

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
    

@api_view(['GET'])
def get_caseNo(request):

    cases = case_no.objects.all()

    serializer = caseSerializer(
        cases,
        many = True
    )

    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_caseNo(request):

    if request.user.Profile.role != "admin":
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

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def get_shelf(request):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    shelves = shelf.objects.all()

    if request.method == 'GET':
        serializer = shelfSerializer(
            shelves,
            many = True
        )

        return Response(serializer.data)
    
    elif request.method == 'POST':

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

@api_view(['PUT', 'PATCH'])
@permission_classes([IsAuthenticated])
def update_part(request, pk):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    try:
        part_obj = part.objects.get(partNo = pk)

    except part.DoesNotExist:
        return Response (status=404)
    
    serializer = partSerializer(
        part_obj,
        data = request.data,
        partial = (request.method == 'PATCH')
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
        part_obj = part.objects.get(partNo = pk)

    except part.DoesNotExist:
        return Response(
            "Part not found",
            status=404
        )
    
    part_obj.delete()

    return Response(
        "part deleted successfully",
        status=204
    )

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def auth_test(request):
    print("Reached")
    return Response({
        "user": request.user.username
    })

@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_case (request, pk):

    if request.user.profile.role != "admin":
        return Response(
            {"error: not authorised"},
            status=403
        )
    
    try:
        case_obj = case_no.objects.get(caseNo = pk)

    except part.DoesNotExist:
        return Response(
            "Part not found",
            status=404
        )
    
    case_obj.delete()

    return Response(
        "case deleted successfuly",
        status = 204
    )