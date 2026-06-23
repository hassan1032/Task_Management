import React from "react";
import { useState, useRef, useEffect, useContext } from "react";
import "../ViewAllTasks/ViewAllTasks.css";
import BASEURL from "../../routes/Api";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoMdArrowRoundForward } from "react-icons/io";
import { FaUserEdit } from "react-icons/fa";
import ScheduleTaskDataTable from "../ScheduleTaskDataTable/ScheduleTaskDataTable";
import axios from "axios";
import { toast } from "react-toastify";

const ScheduleTaskData = () => {
  const scrollContainerRef = useRef(null);
  const [ScheduleData, setScheduleData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshData, setRefreshData] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(9);
  const [totalPages, setTotalPages] = useState(1); // To manage total pages

  const fetchScheduleTaskData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${BASEURL}get/all/sedule/task/admin?page=${page}&limit=${limit}`,
        {}
      );

      setScheduleData(response?.data?.data);
      setTotalPages(response?.data?.totalPages || 1);

      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log("Error fetching Schedule Data History", error);
    }
  };

  // useEffect(() => {
  //   fetchScheduleTaskData();
  // }, []);

  useEffect(() => {
    fetchScheduleTaskData();
  }, [refreshData, page]);

  const handleDeleteTasks = async (e, taskGroupId) => {
    e.preventDefault();
    const confirmTask = window.confirm(
      "Are you sure you want to Delete Schedule Tasks "
    );
    if (confirmTask) {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("User is not Authenticated ");
        return;
      }

      try {
        const response = await axios.delete(
          `${BASEURL}sedule/task/delete/${taskGroupId}`,

          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            // data: { taskId: _id },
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
        console.error("Failed to Delete Schedule Tasks", error);
      }
    } else {
      return;
    }
  };

  // Fetch Tasks

  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <div style={{ color: "white" }}>
      <div className="view_task_container">
        {/* Render the edit popup if isEditPopupOpen is true */}

        <div className="view_all_task" style={{ height: "78vh" }}>
          <div className="view_task_heading">
            <h2>Schedule Tasks Data</h2>
            {/* <p>{`1-${getFilteredTasks().length} of ${tasks.length}`}</p> */}
          </div>

          <div className="all_task_table">
            {/* <div>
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
            </div> */}

            <div
              className="task_table_heading"
              style={{
                fontSize: "13px",
                display: "grid",
                gridTemplateColumns:
                  " 200px 210px 160px 230px 100px 100px 100px 50px ",
              }}
            >
              <div className="table_heading_items_div">
                <FaUserEdit />
                <p>Task title</p>
              </div>
              <div className="table_heading_items_div">
                <FaUserEdit />
                <p>Description</p>
              </div>
              <div className="table_heading_items_div">
                <FaUserEdit />
                <p>Date/Start Date</p>
              </div>
              <div className="table_heading_items_div">
                <FaUserEdit />
                <p>Frequency</p>
              </div>
              <div className="table_heading_items_div">
                <FaUserEdit />
                <p>Duration</p>
              </div>
              <div className="table_heading_items_div">
                <FaUserEdit />
                <p>Priority</p>
              </div>
              <div className="table_heading_items_div">
                <FaUserEdit />
                <p>Attachment</p>
              </div>
              <div className="table_heading_items_div">
                <p>Delete</p>
              </div>
            </div>
          </div>

          {/* Rows  */}
          <div className="scrollable-task-table" ref={scrollContainerRef}>
            <ScheduleTaskDataTable
              ScheduleData={ScheduleData}
              //   tasks={getFilteredTasks()}
              //   highlightInprocess={activeTab === 1}
              //   highlightCompleted={activeTab === 2}
              //   highlightIncomplete={activeTab === 3}
              //   handleTaskClick={handleTaskClick}
              handleDeleteTasks={handleDeleteTasks}
              //   handleEditClick={handleEditClick} // Pass the edit handler to TaskTable
            />
          </div>
        </div>
        {/* Page more navigator */}
        <div className="page_navigator">
          <div>{}</div>
          <div className="change_page_div">
            <div className="row_per_page_div">
              <p>Rows per page: </p>
              <p>{9}</p>
            </div>
            <div>
              <button
                onClick={handlePrevPage}
                disabled={page === 1}
                className={
                  page === 1
                    ? "disabled_button_pagination"
                    : "back_forward_icons"
                }
              >
                <IoMdArrowRoundBack />
              </button>
              <button
                onClick={handleNextPage}
                disabled={page === totalPages}
                className={
                  page === totalPages
                    ? "disabled_button_pagination"
                    : "back_forward_icons"
                }
              >
                <IoMdArrowRoundForward />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleTaskData;
