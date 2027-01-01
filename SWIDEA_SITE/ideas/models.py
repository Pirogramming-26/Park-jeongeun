from django.db import models
from django.conf import settings


class DevTool(models.Model):
    name = models.CharField(max_length=50)
    kind = models.CharField(max_length=50)
    content = models.TextField()

    def __str__(self):
        return self.name


class Idea(models.Model):
    title = models.CharField(max_length=100)
    image = models.ImageField(upload_to='ideas/')
    content = models.TextField()
    interest = models.IntegerField(default=0)
    devtool = models.ForeignKey(DevTool, on_delete=models.CASCADE, related_name='ideas')

    def __str__(self):
        return self.title



class IdeaStar(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='stars')
    idea = models.ForeignKey(Idea, on_delete=models.CASCADE, related_name='stars')

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user', 'idea'], name='unique_idea_star'),
        ]