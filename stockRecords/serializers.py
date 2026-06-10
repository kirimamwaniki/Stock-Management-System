from rest_framework import serializers
from .models import *

class partSerializer(serializers.ModelSerializer):

    class Meta:
        model = part
        fields = "__all__"

class stockSerializer(serializers.ModelSerializer):

    class Meta:
        model = shelf
        fields = "__all__"   