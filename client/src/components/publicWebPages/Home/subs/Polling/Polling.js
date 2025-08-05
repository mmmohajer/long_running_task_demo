import { useState, useEffect } from "react";

import Div from "@/baseComponents/reusableComponents/Div";

import useApiCalls from "@/hooks/useApiCalls";
import {
  LONG_RUN_TASK_API_ROUTE,
  LONG_RUN_TASK_POLLING_API_ROUTE,
} from "@/constants/apiRoutes";

const Polling = ({ setProgressVal, uniqueKeyForPolling }) => {
  const [taskCompleted, setTaskCompleted] = useState(false);
  // -----------------------------------------------------
  // -----------------------------------------------------
  const [sendLongRunTaskRequest, setSendLongRunTaskRequest] = useState(false);
  const { data: longRunTaskData, status: longRunTaskStatus } = useApiCalls({
    method: "POST",
    url: LONG_RUN_TASK_API_ROUTE,
    sendReq: sendLongRunTaskRequest,
    setSendReq: setSendLongRunTaskRequest,
    bodyData: { key: uniqueKeyForPolling },
    showLoading: false,
    showErrerMessage: true,
  });
  useEffect(() => {
    if (longRunTaskData) {
      setProgressVal(100);
      setTaskCompleted(true);
    }
  }, [longRunTaskData]);
  useEffect(() => {
    setSendLongRunTaskRequest(true);
  }, []);
  // -----------------------------------------------------
  // -----------------------------------------------------
  // -----------------------------------------------------
  // -----------------------------------------------------
  const [sendLongRunTaskPollingRequest, setSendLongRunTaskPollingRequest] =
    useState(false);
  const { data: longRunTaskPollingData, status: longRunTaskPollingStatus } =
    useApiCalls({
      method: "POST",
      url: LONG_RUN_TASK_POLLING_API_ROUTE,
      sendReq: sendLongRunTaskPollingRequest,
      setSendReq: setSendLongRunTaskPollingRequest,
      bodyData: { key: uniqueKeyForPolling },
      showLoading: false,
      showErrerMessage: true,
    });
  useEffect(() => {
    if (longRunTaskPollingData?.progress) {
      setProgressVal(longRunTaskPollingData?.progress);
    }
  }, [longRunTaskPollingData]);
  useEffect(() => {
    let pollingInterval = null;
    if (!taskCompleted) {
      pollingInterval = setInterval(() => {
        setSendLongRunTaskPollingRequest(true);
      }, 1000);
    } else if (taskCompleted && pollingInterval) {
      clearInterval(pollingInterval);
    }
    return () => clearInterval(pollingInterval);
  }, [taskCompleted]);
  // -----------------------------------------------------
  // -----------------------------------------------------

  return (
    <>
      {!taskCompleted ? (
        <Div className="p-20px">
          <Div>Task in Progress...</Div>
        </Div>
      ) : (
        <Div className="p-20px">Task Completed!</Div>
      )}
    </>
  );
};

export default Polling;
