from rest_framework import serializers
from .models import *

class partSerializer(serializers.ModelSerializer):
    floor = serializers.IntegerField(
        source='box.floor.floor_no',
        read_only=True
    )

    box_ID = serializers.CharField(
        source = 'box.box_ID',
        read_only = True
    )

    box = serializers.PrimaryKeyRelatedField(
        queryset=Box.objects.all()
    )

    company = serializers.PrimaryKeyRelatedField(
        queryset=Company.objects.all()
    )

    boxNo = serializers.CharField(
        source="box.boxNo",
        read_only=True
    )


    dateReceived = serializers.DateTimeField(format="%Y-%m-%d")
    class Meta:
        model = Part
        fields = [
            'partNo',
            'box_ID',
            'box',
            'boxNo',
            'floor',
            'dateReceived',
            'quantity',
            'description',
            'brand',
            'company',
        ]

class companySerializer(serializers.ModelSerializer):
    parts = partSerializer(
        many = True
    )
    class Meta:
        model = Company
        fields = [
            "companyName",
            "parts",
        ]

class boxSerializer(serializers.ModelSerializer):
    parts_count = serializers.SerializerMethodField()
    floor = serializers.PrimaryKeyRelatedField(
            queryset=Floor.objects.all()
        )
    class Meta:
        model = Box
        fields = [
            'boxNo',
            'box_ID',
            'parts_count',
            'floor'
        ] 

    def get_parts_count(self, obj):
        return obj.part_set.count()

class floorSerializer(serializers.ModelSerializer):
    boxes = boxSerializer(
        source="box_set",
        many=True,
        read_only=True
    )

    boxes_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Floor
        fields = [
            'floor_no',
            'location_ID',
            'boxes',
            'boxes_count'
        ]

    def get_boxes_count(self, obj):
        return obj.box_set.count()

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
            'brand',
            'Delivered_to'
        ] 