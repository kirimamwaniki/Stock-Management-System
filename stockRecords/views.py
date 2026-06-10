from django.shortcuts import render
from rest_framework.generics import *
from .models import *
from .serializers import *
from django.http import JsonResponse
from rest_framework.response import Response
from rest_framework.decorators import api_view


class partListView(ListAPIView):
    queryset = part.objects.all()

    serializer_class = partSerializer

class shelfListView(ListAPIView):
    queryset = shelf.objects.all()

    serializer_class = stockSerializer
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
def get_parts(request):

    parts = part.objects.all()

    serializer = partSerializer(
        parts,
        many = True
    )

    return Response(serializer.data)