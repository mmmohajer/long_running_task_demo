from app.views import long_run_task

LongRunTaskViewSet = long_run_task.LongRunTaskViewSet.as_view()
LongRunTaskPollingViewSet = long_run_task.LongRunTaskPollingViewSet.as_view()