from django.db import models

class SensorData(models.Model):
    crop_name = models.CharField(max_length=100)
    soil_moisture = models.FloatField()
    soil_temperature = models.FloatField()
    humidity = models.FloatField()
    disease_risk = models.CharField(max_length=20, blank=True)
    irrigation_advice = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if self.humidity >= 85:
            self.disease_risk = "High"
        elif self.humidity >= 65:
            self.disease_risk = "Medium"
        else:
            self.disease_risk = "Low"

        if self.soil_moisture < 30:
            self.irrigation_advice = "Water immediately"
        elif self.soil_moisture < 50:
            self.irrigation_advice = "Monitor soil and water soon"
        else:
            self.irrigation_advice = "No irrigation needed"

        super().save(*args, **kwargs)

    def __str__(self):
        return self.crop_name