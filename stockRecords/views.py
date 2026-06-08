from django.shortcuts import render
from rest_framework.generics import *
from .models import *
from .serializers import *

class partListView(ListAPIView):
    queryset = parts.objects.all()

    serializer_class = partSerializer

class shelfListView(ListAPIView):
    queryset = shelf.objects.all()

    serializer_class = stockSerializer
# Create your views here.
