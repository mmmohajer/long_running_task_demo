import Div from "@/baseComponents/reusableComponents/Div";

const Loader = ({ progressVal }) => {
  return (
    <>
      <Div className="f-s-px-12 f-b m-l-16">{progressVal}%</Div>
      <Div className="width-per-100 bg-white br-all-solid-1 height-px-20 br-rad-px-10 of-hidden">
        <Div
          style={{ width: `${progressVal}%` }}
          className="bg-blue height-px-20 global-transition"
        ></Div>
      </Div>
    </>
  );
};

export default Loader;
