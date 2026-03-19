from django.db import models

class Game(models.Model):
    title = models.CharField(max_length=120)

    def __str__(self):
        return self.title

class Group(models.Model):
    title = models.CharField(max_length=120)
    game = models.ForeignKey(Game, on_delete=models.SET_NULL, blank=True, null=True)

    def __str__(self):
        return self.title
    
class Word(models.Model):
    title = models.CharField(max_length=120)
    group = models.ForeignKey(Group, on_delete=models.SET_NULL, blank=True, null=True, related_name="words")

    def __str__(self):
        return self.title