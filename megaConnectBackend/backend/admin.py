from django.contrib import admin
from .models import Word, Group, Game

class GameAdmin(admin.ModelAdmin):
    list_display = ('title',)

class GroupAdmin(admin.ModelAdmin):
    list_display = ('title', 'game',)

class WordAdmin(admin.ModelAdmin):
    list_display = ('title', 'group',)

# Register your models here.
admin.site.register(Game, GameAdmin)
admin.site.register(Group, GroupAdmin)
admin.site.register(Word, WordAdmin)

# npm start
#     Starts the development server.

#   npm run build
#     Bundles the app into static files for production.

#   npm test
#     Starts the test runner.

#   npm run eject
#     Removes this tool and copies build dependencies, configuration files
#     and scripts into the app directory. If you do this, you can’t go back!

# We suggest that you begin by typing:

#   cd megaconnect-frontend
#   npm start