import React from "react";
import "../ViewAllTasks/ViewAllTasks.css";
// import './TaskTable.css'
import { MdMargin } from "react-icons/md";
import { AiFillEdit } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { FaComment } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";
import { BiSolidFilePdf } from "react-icons/bi";
const ScheduleTaskDataTable = ({
  ScheduleData,
  handleDeleteTasks,
  highlightIncomplete,
  highlightCompleted,
  highlightInprocess,
}) => {
  // Month and day mapping objects
  const monthMap = {
    January: "Jan",
    February: "Feb",
    March: "Mar",
    April: "Apr",
    May: "May",
    June: "Jun",
    July: "Jul",
    August: "Aug",
    September: "Sep",
    October: "Oct",
    November: "Nov",
    December: "Dec",
  };

  const dayMap = {
    Sunday: "Sun",
    Monday: "Mon",
    Tuesday: "Tue",
    Wednesday: "Wed",
    Thursday: "Thu",
    Friday: "Fri",
    Saturday: "Sat",
  };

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

  // Function to get short month name
  const getShortMonth = (monthName) => {
    const formattedMonth =
      monthName.charAt(0).toUpperCase() + monthName.slice(1).toLowerCase();
    return monthMap[formattedMonth] || monthName;
  };

  // Function to get short day name
  const getShortDay = (dayName) => {
    const formattedDay =
      dayName.charAt(0).toUpperCase() + dayName.slice(1).toLowerCase();
    return dayMap[formattedDay] || dayName;
  };

  // ... (rest of your component code remains the same)
  // const current = new Date();
  return (
    <div className="task_row_table">
      {ScheduleData.map((task) => {
        // console.log("oldDate", task?.dueDate);

        const startDate = task?.startDate ? new Date(task?.startDate) : null;
        // const dueDateUTC = new Date(task?.dueDate).toUTCString();
        // console.log("dueDate", startDate);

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
            style={{
              fontSize: "13px",
              display: "grid",
              gridTemplateColumns:
                " 200px 210px 160px 230px 80px 100px 120px 50px",
            }}
            // onClick={() => handleTaskClick(task)}
          >
            <div>{task.taskTittle}</div>
            <div>{task.description}</div>

            <div>
              {startDate?.toLocaleDateString()} |{" "}
              {startDate?.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
            {/* <div className={`high_div ${getPriorityClass(task.priority)}`}>
              {task.priority}
            </div> */}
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
            <div style={{ display: "flex" }}>
              <span>{task.frequency}:</span>{" "}
              <span>
                {task.frequency === "Monthly" &&
                  task.months.map(getShortMonth).join(", ")}
                {task.frequency === "Weekly" &&
                  task.days.map(getShortDay).join(", ")}
                {task.frequency === "Daily" && "Daily"}
              </span>
            </div>
            <div style={{ padding: "0px 10px" }}>{task.duration} day</div>
            <div className={`high_div ${getPriorityClass(task.priority)}`}>
              {task.priority}
            </div>
            <div style={{ color: "red" }}>
              <p
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <a
                  href={task?.fileAttachments}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "red",
                  }}
                >
                  <BiSolidFilePdf style={{ width: "50px", height: "25px" }} />
                </a>
              </p>
            </div>

            <div className="edit_delete_div">
              {/* <AiFillEdit
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(task);
                }}
                className="TaskDetails_view"
              /> */}

              <MdDelete
                className="DeleteTasks_icon"
                onClick={(e) => {
                  e.stopPropagation(); // Stop event propagation
                  handleDeleteTasks(e, task.taskGroupId);
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ScheduleTaskDataTable;
