from django.shortcuts import render
from rest_framework import viewsets
from .serializers import WordSerializer, GroupSerializer
from .models import Word, Group

# Create your views here.

class WordView(viewsets.ModelViewSet):
    serializer_class = WordSerializer
    queryset = Word.objects.all()

class GroupView(viewsets.ModelViewSet):
    serializer_class = GroupSerializer
    queryset = Group.objects.all()
