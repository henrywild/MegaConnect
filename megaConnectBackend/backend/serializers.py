from rest_framework import serializers
from .models import Word, Group

class WordSerializer(serializers.ModelSerializer):
    class Meta:
        model = Word
        fields = ('id', 'title', 'group')
        depth = 2

class GroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = Group
        fields = ('id', 'title', 'words')
        depth = 2