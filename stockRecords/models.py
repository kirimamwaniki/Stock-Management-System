from django.utils import timezone
from django.contrib.auth.models import User
from django.db import models
from django.db.models.signals import post_save
from django.dispatch import receiver
import re

@receiver(post_save, sender=User)
def create_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)


class Profile(models.Model):
    USER_ROLES = (
        ('admin', 'Admin'),
        ('staff', 'Staff'),
    )

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=10, choices=USER_ROLES, default='staff')

    def __str__(self):
        return self.user.username

class Floor (models.Model):
    floor_no = models.IntegerField(primary_key=True)
    location_ID = models.CharField(max_length=50)

class Box(models.Model):
    box_ID = models.CharField(max_length=30, null=True)
    boxNo  = models.CharField(max_length=20, primary_key=True, editable=False)
    floor = models.ForeignKey(
        Floor,
        on_delete=models.CASCADE,
        default=1
    )

    def save(self, *args, **kwargs):
        if not self.boxNo:
            last_box = (
                Box.objects.filter(floor=self.floor)
                .order_by("-boxNo")
                .first()
            )

            if last_box:
                last_number = int(last_box.boxNo.split("-")[1])
                next_number = last_number + 1
            else:
                next_number = 1

            self.boxNo = f"FL{self.floor.floor_no}-{next_number:03d}"

        super().save(*args, **kwargs)

class Company(models.Model):
    companyName= models.CharField(max_length=255, primary_key=True)



class Part(models.Model):
    partNo = models.CharField(max_length=50, primary_key=True, unique=True)
    airway = models.IntegerField(default=0)
    box = models.ForeignKey(
        Box, 
        on_delete=models.CASCADE
    )
    company = models.ForeignKey(
        Company,
        on_delete = models.CASCADE,
        related_name="parts"
    )
    dateReceived = models.DateTimeField(default=timezone.now)
    quantity = models.IntegerField(default=0)
    description = models.CharField(max_length=255, blank=True, default="--")
    brand = models.CharField(max_length=255, blank=True, default="--")

class Case_no (models.Model):
    caseNo = models.CharField(max_length=150, primary_key=True, unique=True)
    partNo = models.ForeignKey(
        Part,
        on_delete=models.CASCADE,
    )
    dateSupplied = models.DateTimeField(default=timezone.now)
    quantity = models.IntegerField(default=0)
    Delivered_to = models.CharField(max_length=250, default="--")