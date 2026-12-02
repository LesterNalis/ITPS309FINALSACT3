from django.db import models


class Profile(models.Model):
    name = models.CharField(max_length=80, default='Lester')
    bio = models.CharField(max_length=180, default='Illustrator')
    profile_picture = models.ImageField(
        upload_to='profiles/',
        default='profiles/profile-art.png',
    )

    def __str__(self):
        return self.name

# Create your models here.
