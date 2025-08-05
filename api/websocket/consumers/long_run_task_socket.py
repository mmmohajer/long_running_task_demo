from channels.generic.websocket import AsyncWebsocketConsumer
import json
import time
import asyncio

class LongRunTaskConsumer(AsyncWebsocketConsumer):

    async def _send_json(self, data):
        await self.send(text_data=json.dumps(data))

    async def connect(self):
        await self.accept()
        await self._send_json({
            "message": "Connected to test socket"
        })
        for i in range(0, 101):
            await asyncio.sleep(0.2)
            await self._send_json({
                "progress": i
            })