from django.contrib.auth.models import User
from django.db import models
from django.db.models.signals import post_save
from django.dispatch import receiver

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

class shelf(models.Model):
    shelfNo  = models.CharField(max_length=20, primary_key=True)
    floor = models.IntegerField(default=1)
# Create your models here.

class part(models.Model):
    partNo = models.CharField(max_length=50, primary_key=True, unique=True)
    shelfNo = models.ForeignKey(
        shelf, 
        on_delete=models.CASCADE
    )
    dateReceived = models.DateTimeField(auto_now_add=True)
    quantity = models.IntegerField(default=0)
    description = models.CharField(max_length=255, blank=True)
    brand = models.CharField(max_length=255, blank=True)

class Floor (models.Model):
    floor_no = models.IntegerField(primary_key=True)
    location_ID = models.CharField(max_length=50)

class case_no (models.Model):
    caseNo = models.IntegerField(primary_key=True, unique=True)
    partNo = models.ForeignKey(
        part,
        on_delete=models.CASCADE,
    )
    floor_no = models.ForeignKey(
        Floor,
        on_delete=models.CASCADE,
        default=1
    )
    dateSupplied = models.DateTimeField(auto_now_add=True)
    quantity = models.IntegerField(default=0)