
from django.core.cache import cache
from rest_framework import views, permissions, response, status
import time



class LongRunTaskViewSet(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, format=None):
        try:
            key=request.data.get("key")
            if not key:
                return response.Response(status=status.HTTP_400_BAD_REQUEST, data={"message": "Key is required"})
            cur_val = 0
            cache.set('long_run_task_progress', cur_val, 3600)
            for i in range(0, 101):
                time.sleep(0.2)
                cur_val = i
                cache.set(f'long_run_task_progress_{key}', cur_val, 3600)
            return response.Response(status=status.HTTP_200_OK, data={"progress": cache.get(f'long_run_task_progress_{key}')})
        except Exception as e:
            print(e)
            return response.Response(status=status.HTTP_400_BAD_REQUEST, data={"message": f"{str(e)}"})


class LongRunTaskPollingViewSet(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, format=None):
        try:
            key=request.data.get("key")
            if not key:
                return response.Response(status=status.HTTP_400_BAD_REQUEST, data={"message": "Key is required"})
            return response.Response(status=status.HTTP_200_OK, data={"progress": cache.get(f'long_run_task_progress_{key}')})
        except Exception as e:
            return response.Response(status=status.HTTP_400_BAD_REQUEST, data={"message": f"{str(e)}"})

