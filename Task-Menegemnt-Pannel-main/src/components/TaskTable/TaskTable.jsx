import React from "react";
import "../ViewAllTasks/ViewAllTasks.css";
// import './TaskTable.css'
import { MdMargin } from "react-icons/md";
import { AiFillEdit } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { FaComment } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";

const TaskTable = ({
  tasks,
  highlightIncomplete,
  highlightCompleted,
  highlightInprocess,
  handleTaskClick,
  handleDeleteTasks,
  handleEditClick, // Add handleEditClick prop
}) => {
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

  console.log("tasks", tasks);

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "pending_status"; // Gray
      case "InProcess":
        return "in_progress_status"; // Blue
      case "Completed":
        return "completed_status"; // Green
      default:
        return "";
    }
  };

  // const current = new Date();
  return (
    <div className="task_row_table">
      {tasks.map((task) => {
        console.log("oldDate", task?.dueDate);

        const dueDate = task?.dueDate ? new Date(task?.dueDate) : null;
        // const dueDateUTC = new Date(task?.dueDate).toUTCString();
        console.log("dueDate", dueDate);

        return (
          <div
            key={task.id}
            className={`task_rows  ${
              highlightIncomplete && task.status === "Pending"
                ? "transparent-red-overlay"
                : ""
            } ${
              highlightCompleted && task.status === "Completed"
                ? "green-overlay"
                : ""
            }  ${
              highlightInprocess && task.status === "InProcess"
                ? "yellow-overlay"
                : ""
            }`}
            onClick={() => handleTaskClick(task)}
          >
            <div>{task.taskTittle}</div>
            <div>
              {dueDate?.toLocaleDateString()} |{" "}
              {dueDate?.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
            <div className={`high_div ${getPriorityClass(task.priority)}`}>
              {task.priority}
            </div>
            {/* <div className="task_comment_container">
              <div className="group_profile_div">
                <div className="profile-icons">
                  <img
                    src="profile1.jpg"
                    alt="Profile 1"
                    className="profile-img"
                  />
                  <img
                    src="profile2.jpg"
                    alt="Profile 2"
                    className="profile-img"
                  />
                  <img
                    src="profile3.jpg"
                    alt="Profile 3"
                    className="profile-img"
                  />
                </div>
                <p>+2</p>
              </div>
              <div className="comment_icon_div">
                <FaComment />
                <p>10</p>
              </div>
            </div> */}
            <div className={`pending_div ${getStatusClass(task.status)}`}>
              <GoDotFill />
              <p>{task.status}</p>
            </div>

            <div className="edit_delete_div">
              <AiFillEdit
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(task);
                }}
                className="TaskDetails_view"
              />

              <MdDelete
                className="DeleteTasks_icon"
                onClick={(e) => {
                  e.stopPropagation(); // Stop event propagation
                  handleDeleteTasks(e, task._id);
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskTable;
