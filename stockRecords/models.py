from django.db import models

class shelf(models.Model):
    shelfNo  = models.CharField(max_length=20, primary_key=True)
    floor = models.IntegerField(default=1)
# Create your models here.

class part(models.Model):
    partNo = models.CharField(max_length=50, primary_key=True)
    shelfNo = models.ForeignKey(
        shelf, 
        on_delete=models.CASCADE
    )
    dateReceived = models.DateTimeField(auto_now_add=True)
    quantity = models.IntegerField(default=0)


class case_no (models.Model):
    caseNo = models.IntegerField(primary_key=True)
    partNo = models.ForeignKey(
        part,
        on_delete=models.CASCADE,
        related_name="cases"
    )
    dateSupplied = models.DateTimeField(auto_now_add=True)