import React, { useState, useRef, useEffect, useContext } from "react";
import "../ViewAllTasks/ViewAllTasks.css";
import { Link, useNavigate } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoMdArrowRoundForward } from "react-icons/io";
import { FaUserEdit } from "react-icons/fa";
import ScheduleTaskTable from "../ScheduleTaskTable/ScheduleTaskTable.jsx";
import axios from "axios";
import { toast } from "react-toastify";
import BASEURL from "../../routes/Api.js";
import { UserContext } from "../../App.jsx";
import EditSimpleTask from "../EditSimpleTask/EditSimpleTask.jsx";

const ViewAllTasks = () => {
  const { tasks, setTasks } = useContext(UserContext);
  const [activeTab, setActiveTab] = useState(0);
  const scrollContainerRef = useRef(null);
  const navigate = useNavigate();
  const [refreshData, setRefreshData] = useState(false);
  // for edit task popup
  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false); // State for popup visibility
  const [selectedTask, setSelectedTask] = useState(null); // State to store the selected task

  // Function to handle edit icon click
  const handleEditClick = (task) => {
    setSelectedTask(task); // Set the selected task
    setIsEditPopupOpen(true); // Open the popup
  };

  // Function to handle task update
  const handleTaskUpdate = (updatedTask) => {
    // Update the task in the tasks list
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );
    setIsEditPopupOpen(false); // Close the popup
  };
  // Delete Task

  const handleDeleteTasks = async (e, _id) => {
    e.preventDefault();
    const confirmTask = window.confirm("Are you sure you want to Delete Task ");
    if (confirmTask) {
      console.log("id", _id);

      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("User is not Authenticated ");
        return;
      }
      console.log("token", token);
      try {
        const response = await axios.delete(
          `${BASEURL}task/delete`,

          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            data: { taskId: _id },
          }
        );

        toast.success(response.data.message);
        setRefreshData((prevState) => !prevState); // Toggle the value of refreshData
      } catch (error) {
        if (error.response && error?.response?.data) {
          toast.error(error.response?.data?.message);
        } else {
          toast.error("An unexpected error occurred");
        }
        console.error("Failed to Delete Task", error);
      }
    } else {
      return;
    }
  };

  // Fetch Tasks

  useEffect(() => {
    fetchTaskData();
  }, [refreshData]);

  const fetchTaskData = async () => {
    try {
      const response = await axios.get(`${BASEURL}get/all/task/admin`, {
        headers: {
          // Authorization: `Bearer ${token}`, // Include token in headers
        },
      });

      setTasks(response?.data?.data);

      console.log(response?.data?.message);
    } catch (error) {
      toast.error(error.response?.data?.message);
      console.log("Something went wrong", error);
      console.error("API Error:", error);
    }
  };

  console.log("tasks", tasks);

 
  const taskStatusNav = [
    "Current Tasks",
    "InProcess Tasks",
    "Completed Tasks",
    "Incomplete Tasks",
  ];

  // // Filter tasks based on the active tab
  // const getFilteredTasks = () => {
  //   switch (activeTab) {
  //     case 1: // Incomplete Tasks
  //       return tasks.filter((task) => task.status === "InProcess");
  //     case 2: // Completed Tasks
  //       return tasks.filter((task) => task.status === "Completed");
  //     case 3: // InProcess Tasks
  //       return tasks.filter((task) => task.status === "Incomplete");
  //     default: // Current Tasks (All)
  //       return tasks.filter((task) => task.status === "Pending");
  //   }
  // };

  const getFilteredTasks = () => {
    const scheduledTasks = tasks.filter((task) => task.isScheduled === true); // Only Scheduled Tasks

    switch (activeTab) {
      case 1: // InProcess Tasks
        return scheduledTasks.filter((task) => task.status === "InProcess");
      case 2: // Completed Tasks
        return scheduledTasks.filter((task) => task.status === "Completed");
      case 3: // Incomplete Tasks
        return scheduledTasks.filter((task) => task.status === "Incomplete");
      default: // Current Tasks (Pending)
        return scheduledTasks.filter((task) => task.status === "Pending");
    }
  };

  console.log("Filtered Tasks:", getFilteredTasks());

  const handleScrollBack = () => {
    scrollContainerRef.current.scrollBy({
      top: -385,
      behavior: "smooth",
    });
  };

  const handleScrollForward = () => {
    scrollContainerRef.current.scrollBy({
      top: 385,
      behavior: "smooth",
    });
  };

  const handleTaskClick = (tasks) => {
    console.log("Task clicked:", tasks);
    navigate(`/home/task/${tasks._id}`, { state: tasks });
  };

  return (
    <div className="view_task_container">
      {/* Render the edit popup if isEditPopupOpen is true */}
      {isEditPopupOpen && (
        <EditSimpleTask
          setIsOpen={setIsEditPopupOpen}
          task={selectedTask}
          onTaskUpdate={handleTaskUpdate}
        />
      )}
      <div className="view_all_task">
        <div className="view_task_heading">
          <h2>Schedule Task Management</h2>
          <p>{`1-${getFilteredTasks().length} of ${tasks.length}`}</p>
        </div>

        <div className="all_task_table">
          <div>
            <ul className="task_status_nav">
              {taskStatusNav.map((status, index) => (
                <div
                  key={index}
                  className={`task_status_item ${
                    activeTab === index ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(index)}
                >
                  <li>{status}</li>
                  <div className="line_hover"></div>
                </div>
              ))}
            </ul>
            <hr style={{ margin: "0px 20px" }} />
          </div>

          <div className="task_table_heading">
            <div className="table_heading_items_div">
              <FaUserEdit />
              <p>Task title</p>
            </div>
            <div className="table_heading_items_div">
              <FaUserEdit />
              <p>Due date</p>
            </div>
            {/* <div className="table_heading_items_div">
              <FaUserEdit />
              <p>Frequency</p>
            </div>
            <div className="table_heading_items_div">
              <FaUserEdit />
              <p>Duration</p>
            </div> */}
            <div className="table_heading_items_div">
              <FaUserEdit />
              <p>Priority</p>
            </div>
            {/* <div className="table_heading_items_div">
              <FaUserEdit />
              <p>Assignees</p>
            </div> */}
            <div className="table_heading_items_div">
              <FaUserEdit />
              <p>Status</p>
            </div>
            <div className="table_heading_items_div">
              <p>Edit / Delete</p>
            </div>
          </div>
        </div>

        {/* Rows  */}
        <div className="scrollable-task-table" ref={scrollContainerRef}>
          <ScheduleTaskTable
            tasks={getFilteredTasks()}
            highlightInprocess={activeTab === 1}
            highlightCompleted={activeTab === 2}
            highlightIncomplete={activeTab === 3}
            handleTaskClick={handleTaskClick}
            handleDeleteTasks={handleDeleteTasks}
            handleEditClick={handleEditClick} // Pass the edit handler to TaskTable
          />
        </div>
      </div>
      {/* Page more navigator */}
      <div className="page_navigator">
        <div>{}</div>
        <div className="change_page_div">
          <div className="row_per_page_div">
            <p>Rows per page: </p>
            <p>{8}</p>
          </div>
          <div>
            <button onClick={handleScrollBack} className="back_forward_icons">
              <IoMdArrowRoundBack />
            </button>
            <button
              onClick={handleScrollForward}
              className="back_forward_icons"
            >
              <IoMdArrowRoundForward />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAllTasks;
