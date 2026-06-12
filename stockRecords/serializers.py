from rest_framework import serializers
from .models import *

class partSerializer(serializers.ModelSerializer):
    floor = serializers.IntegerField(
        source='shelfNo.floor',
        read_only=True
    )

    dateReceived = serializers.DateTimeField(format="%Y-%m-%d", read_only=True)
    class Meta:
        model = part
        fields = [
            'partNo',
            'shelfNo',
            'floor',
            'dateReceived',
            'quantity'
        ]

class shelfSerializer(serializers.ModelSerializer):

    class Meta:
        model = shelf
        fields = "__all__"   

class caseSerializer(serializers.ModelSerializer):

    quantity = serializers.IntegerField(
        source = 'partNo.quantity',
        read_only = True
    )

    dateSupplied = serializers.DateTimeField(format="%Y-%m-%d")

    class Meta:
        model = case_no
        fields = [
            'caseNo',
            'partNo',
            'quantity',
            'dateSupplied'
        ] 