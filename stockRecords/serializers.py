from rest_framework import serializers
from .models import *

class partSerializer(serializers.ModelSerializer):
    floor = serializers.IntegerField(
        source='shelfNo.floor_no.floor_no',
        read_only=True
    )

    shelf_ID = serializers.CharField(
        source = 'shelfNo.shelf_ID',
        read_only = True
    )

    dateReceived = serializers.DateTimeField(format="%Y-%m-%d")
    class Meta:
        model = Part
        fields = [
            'partNo',
            'shelf_ID',
            'shelfNo',
            'floor',
            'dateReceived',
            'quantity',
            'description',
            'brand'
        ]

class shelfSerializer(serializers.ModelSerializer):
    parts_count = serializers.SerializerMethodField()

    class Meta:
        model = Shelf
        fields = [
            'shelfNo',
            'shelf_ID',
            'parts_count',
            'floor_no'
        ] 

    def get_parts_count(self, obj):
        return obj.part_set.count()

class floorSerializer(serializers.ModelSerializer):
    shelves = shelfSerializer(
        source="shelf_set",
        many=True,
        read_only=True
    )

    shelfs_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Floor
        fields = [
            'floor_no',
            'location_ID',
            'shelves',
            'shelfs_count'
        ]

    def get_shelfs_count(self, obj):
        return obj.shelf_set.count()

class caseSerializer(serializers.ModelSerializer):

    description = serializers.CharField(
        source = 'partNo.description',
        read_only = True
    )

    brand = serializers.CharField(
        source = 'partNo.brand',
        read_only = True
    )

    dateSupplied = serializers.DateTimeField(format="%Y-%m-%d")

    class Meta:
        model = Case_no
        fields = [
            'caseNo',
            'partNo',
            'quantity',
            'dateSupplied',
            'description',
            'brand'
        ] 