import React from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaCode } from "react-icons/fa6";
import { BsFillPeopleFill } from "react-icons/bs";
import { FaRegCommentDots } from "react-icons/fa";
import { IoDocumentAttach } from "react-icons/io5";

const CardTaskOverview = ({ task }) => {
  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "high_priority"; // Red
      case "Medium":
        return "medium_priority"; // Yellow
      case "Low":
        return "low_priority"; // Green
      default:
        return "";
    }
  };
  return (
    <div className="card_container">
      <div className="card_logo">
        <div className="overview_logo">
          <FaCode />
          <p>Designing</p>
        </div>
        <div>
          <BsThreeDotsVertical />
        </div>
      </div>
      <div>
        <h3>{task?.taskTittle}</h3>
      </div>
      <div style={{ height: "120px", width: "100%", overflow: "hidden" }}>
        <p
          style={{
            color: "#D3D3D3",
          }}
        >
          {task?.description}
        </p>
      </div>
      <div className="priorty-container">
        <div>
          <BsFillPeopleFill />
        </div>
        <div className={`priority_div  ${getPriorityClass(task.priority)}`}>
          {task?.priority}
        </div>
      </div>
      {/* <div className="comment_logo_container">
        <FaRegCommentDots />
        <div>04</div>
        <IoDocumentAttach />
        <div>09</div>
      </div> */}
    </div>
  );
};

export default CardTaskOverview;
