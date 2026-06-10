from rest_framework import serializers
from .models import *

class partSerializer(serializers.ModelSerializer):
    floor = serializers.IntegerField(
        source='shelfNo.floor',
        read_only=True
    )

    class Meta:
        model = part
        fields = [
            'partNo',
            'shelfNo',
            'floor',
            'dateReceived',
            'quantity'
        ]

class stockSerializer(serializers.ModelSerializer):

    class Meta:
        model = shelf
        fields = "__all__"   

class caseSerializer(serializers.ModelSerializer):

    class Meta:
        model = case_no
        fields = "__all__"