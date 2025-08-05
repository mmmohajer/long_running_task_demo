import { useState, useEffect } from "react";

import Div from "@/baseComponents/reusableComponents/Div";

import Polling from "./subs/Polling";
import WebSocket from "./subs/WebSocket";
import Loader from "./subs/Loader";
import { generateRandomString } from "@/utils/helpers";

const Home = () => {
  const [pollingProgress, setPollingProgress] = useState(0);
  const [websocketProgress, setWebSocketProgress] = useState(0);
  const [uniqueKeyForPolling, setUniqueKeyForPolling] = useState("");

  useEffect(() => {
    setUniqueKeyForPolling(generateRandomString(10));
  }, []);
  return (
    <>
      <Div
        type="flex"
        direction="vertical"
        hAlign="center"
        vAlign="center"
        className="flex--gr--1 p-all-16 width-per-100 max-width-px-800 m-l-auto m-r-auto"
      >
        <Div className="f-b text-center m-b-16">Polling Method</Div>
        <Polling
          setProgressVal={setPollingProgress}
          uniqueKeyForPolling={uniqueKeyForPolling}
        />
        <Loader progressVal={pollingProgress} />

        <Div className="f-b text-center m-b-16 m-t-64">WebSocket Method</Div>
        <WebSocket
          progressVal={websocketProgress}
          setProgressVal={setWebSocketProgress}
        />
        <Loader progressVal={websocketProgress} />
      </Div>
    </>
  );
};

export default Home;
