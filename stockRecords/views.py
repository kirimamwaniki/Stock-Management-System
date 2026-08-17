from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes
from django.shortcuts import render
from rest_framework.generics import *
from .models import *
from .serializers import *
from django.http import JsonResponse
from rest_framework.response import Response
from rest_framework.decorators import api_view


def react(request):
    return render(request, "index.html")

#user
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user(request):
    print("Authenticated user:", request.user)
    print("Authenticated:", request.user.is_authenticated)
    
    return Response({
        "username": request.user.username,
        "role": request.user.profile.role,
        "Superuser": request.user.is_superuser
    })

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_user(request):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorized"},
            status=403
        )

    username = request.data.get("username")
    password = request.data.get("password")
    role = request.data.get("role")

    if User.objects.filter(username=username).exists():
        return Response(
            {"error": "Username already exists"},
            status=400
        )

    user = User.objects.create_user(
        username=username,
        password=password
    )

    user.profile.role = role
    user.profile.save()

    return Response(
        {"message": "User created successfully"},
        status=201
    )

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_users(request):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorized"},
            status=403
        )

    users = User.objects.filter(is_superuser=False)

    data = []

    for user in users:
        data.append({
            "id": user.id,
            "username": user.username,
            "role": user.profile.role,
            "is_staff": user.is_staff,
            "is_superuser": user.is_superuser,
        })

    return Response(data)

@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def password_request(request, pk):
    if not request.user.is_superuser:
        return Response(
            {"error": "Not authorized"},
            status=403
        )

    try:
        user = User.objects.get(username = pk)
    except User.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=404
            )

    new_password = request.data.get("password")

    if not new_password:
        return Response(
            {"error": "Password is required"},
            status=400
        )

    user.set_password(new_password)   # Hashes the password
    user.save()

    return Response(
        "password updated successfully",
        status = 204
    )

@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_user(request, id):

    # Only admins can edit users
    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorized"},
            status=403
        )

    # Find the user
    try:
        user = User.objects.get(id=id)

    except User.DoesNotExist:
        return Response(
            {"error": "User not found"},
            status=404
        )

    # Prevent an admin from removing their own admin role
    if (
        user == request.user and
        request.data.get("role") == "staff"
    ):
        return Response(
            {
                "error": "You cannot remove your own admin role."
            },
            status=400
        )

    # Update username
    user.username = request.data.get(
        "username",
        user.username
    )

    # Get the new role
    new_role = request.data.get(
        "role",
        user.profile.role
    )

    # Update Profile role
    user.profile.role = new_role

    # Keep Django permissions synchronized
    if new_role == "admin":
        user.is_staff = True
    else:
        user.is_staff = False

    # Save changes
    user.save()
    user.profile.save()

    return Response(
        {
            "message": "User updated successfully",
            "user": {
                "id": user.id,
                "username": user.username,
                "role": user.profile.role,
                "is_staff": user.is_staff,
                "is_superuser": user.is_superuser,
            }
        }
    )

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_user(request, pk):
    if not request.user.is_superuser:
        return Response(
            {"error": "Not authorized"},
            status=403
        )

    try:
        user_obj = User.objects.get(username=pk)

    except User.DoesNotExist:
        return Response(
            "User not found",
            status=404
        )

    user_obj.delete()

    return Response(
        "User deleted successfully",
        status = 204
    )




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


#Boxes
@api_view(['GET', 'POST'])
def get_box(request):


    boxes = Box.objects.all()

    if request.method == 'GET':
        serializer = boxSerializer(
            boxes,
            many = True
        )

        return Response(serializer.data)
    
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def post_box(request):
    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    if request.method == 'POST':
    
        serializer = boxSerializer(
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
def delete_box(request, box):
    
    if request.user.profile.role != "admin":
        return Response(
            {"error: not authorised"},
            status=403
        )

    try:
        box_obj = Box.objects.get(boxNo = box)

    except Box.DoesNotExist:
        return Response(
            "Part not found",
            status=404
        )

    box_obj.delete()

    return Response(
        "box deleted successfuly",
        status = 204
    )




#company
@api_view(["GET"])
def get_company(request):

    comps = Company.objects.all()

    serializer = companySerializer(
        comps,
        many = True
    )

    return Response(serializer.data)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_company(request, pk):
    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    try: 
        company = Company.objects.get(companyName = pk)

    except Company.DoesNotExist:
        return Response(
            "Company not found",
            status=404
        )

    company.delete()

    return Response(
        "Company deleted successfully",
        status=204
    )

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_company(request, pk):
    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    try: 
        company = Company.objects.get(companyName = pk)

    except Company.DoesNotExist:
        return Response(
            "Company not found",
            status=404
        )

    serializer = companySerializer(
        company,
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

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def post_company(request):
    if request.user.profile.role != 'admin':
        return Response(
            {"error: not authorised"},
            status=403
        )

    serializer = companySerializer(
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
def get_floorBoxes(request, floor_no):
    
    floor = get_object_or_404(Floor, floor_no=floor_no)
    serializer = floorSerializer(floor)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def post_floor(request):

    if request.user.profile.role != "admin":
        return Response(
            {"error": "Not authorised"},
            status=403
        )

    serializer = floorSerializer(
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