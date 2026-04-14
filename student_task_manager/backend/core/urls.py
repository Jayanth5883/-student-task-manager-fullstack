from django.contrib import admin
from django.urls import path, include
from tasks.views import home, task_list

urlpatterns = [
    path('', home, name='home'),
    path('tasks/', task_list, name='task_list'),
    path('admin/', admin.site.urls),
    path('api/', include('tasks.urls')),
]