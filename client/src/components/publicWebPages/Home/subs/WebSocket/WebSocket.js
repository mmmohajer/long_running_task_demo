import { useState, useEffect } from "react";

import Div from "@/baseComponents/reusableComponents/Div";

import useWebSocket from "@/hooks/useWebSocket";
import { WEBSOCKET_LONG_RUN_TASK_API_ROUTE } from "@/constants/apiRoutes";

const WebSocket = ({ progressVal, setProgressVal }) => {
  const [sendReq, setSendReq] = useState(false);
  const { socketRef, send } = useWebSocket({
    sendReq,
    setSendReq,
    url: WEBSOCKET_LONG_RUN_TASK_API_ROUTE,
    onMessage: (event) => {
      const data = JSON.parse(event.data);
      if (data?.progress) {
        setProgressVal(data.progress);
      }
    },
  });
  useEffect(() => {
    if (socketRef.current) {
      console.log("WebSocket connection established");
    }
    setSendReq(true);
  }, []);
  return (
    <>
      {progressVal < 100 ? (
        <Div className="p-20px">
          <Div>Task in Progress...</Div>
        </Div>
      ) : (
        <Div className="p-20px">Task Completed!</Div>
      )}
    </>
  );
};

export default WebSocket;
