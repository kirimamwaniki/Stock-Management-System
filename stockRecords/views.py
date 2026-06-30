from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes
from django.shortcuts import render
from rest_framework.generics import *
from .models import *
from .serializers import *
from django.http import JsonResponse
from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import serializers


class partListView(ListAPIView):
    queryset = part.objects.all()

    serializer_class = partSerializer

class shelfListView(ListAPIView):
    queryset = shelf.objects.all()

    serializer_class = shelfSerializer
# Create your views here.

class caseListView(ListAPIView):
    queryset = case_no.objects.all()

    serializer_class = caseSerializer

def test_api(response):
    return JsonResponse(
        {
            "message" : "Hello from Django"
        }
    )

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
def update_caseNo(request):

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
def update_part(request, pk):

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
def delete_part(request, pk):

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
