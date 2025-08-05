from websocket.consumers import test_socket, long_run_task_socket

TestSocketConsumer = test_socket.TestSocketConsumer.as_asgi()
LongRunTaskConsumer = long_run_task_socket.LongRunTaskConsumer.as_asgi()