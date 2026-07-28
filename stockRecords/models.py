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

class Shelf(models.Model):
    shelf_ID = models.CharField(max_length=30, null=True)
    shelfNo  = models.CharField(max_length=20, primary_key=True, editable=False)
    floor_no = models.ForeignKey(
        Floor,
        on_delete=models.CASCADE,
        default=1
    )

    def save(self, *args, **kwargs):
        if not self.shelfNo:
            last_shelf = (
                Shelf.objects.filter(floor_no=self.floor_no)
                .order_by("-shelfNo")
                .first()
            )

            if last_shelf:
                last_number = int(last_shelf.shelfNo.split("-")[1])
                next_number = last_number + 1
            else:
                next_number = 1

            self.shelfNo = f"FL{self.floor_no.floor_no}-{next_number:03d}"

        super().save(*args, **kwargs)

class Part(models.Model):
    partNo = models.CharField(max_length=50, primary_key=True, unique=True)
    shelfNo = models.ForeignKey(
        Shelf, 
        on_delete=models.CASCADE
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