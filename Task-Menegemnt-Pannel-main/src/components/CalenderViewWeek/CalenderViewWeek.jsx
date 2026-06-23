import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CalenderViewWeek.css"; // Custom styles for the calendar
import { UserContext } from "../../App";
import BASEURL from "../../routes/Api";
import axios from "axios";
import { toast } from "react-toastify";
import { FaSpinner } from "react-icons/fa";

const getCurrentWeek = () => {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 (Sun) to 6 (Sat)

  // Calculate Monday as start of week:
  // If today is Sunday (dayOfWeek === 0), go back 6 days to get Monday.
  // Otherwise, subtract dayOfWeek - 1 days.
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  // Calculate Sunday as the end of the week (Monday + 6 days)
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return { startDate: monday, endDate: sunday };
};

const CalenderViewWeek = () => {
  const [loading, setLoading] = useState(false);
  const { tasks, setTasks } = useContext(UserContext);
  const navigate = useNavigate();

  // Get the current week dates
  const { startDate: initialStart, endDate: initialEnd } = getCurrentWeek();

  // Set state with the current week's start and end dates
  const [startDate, setStartDate] = useState(initialStart);
  const [endDate, setEndDate] = useState(initialEnd);

  useEffect(() => {
    fetchTaskData();
  }, []);
  // useEffect(() => {
  const fetchTaskData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${BASEURL}get/all/task/admin`, {
        headers: {
          // Authorization: `Bearer ${token}`, // Include token in headers
        },
      });

      setTasks(response?.data?.data);
      console.log(response?.data?.message);
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message);
      console.log("Something went wront", error);
      console.error("API Error:", error);
      setLoading(false);
    }
  };

  const mappedTasks =
    tasks?.map((task) => {
      const startDate = task.startDate ? new Date(task.startDate) : null;
      const dueDate = task.dueDate ? new Date(task.dueDate) : null;

      return {
        id: task._id,
        title: task.taskTittle,
        startDate:
          startDate && !isNaN(startDate)
            ? startDate.toISOString().split("T")[0]
            : null,
        dueDate:
          dueDate && !isNaN(dueDate)
            ? dueDate.toISOString().split("T")[0]
            : null,
        color: task.color,
      };
    }) || [];

  console.log("mappedtasks", mappedTasks);

  // Generate week dates dynamically
  const generateWeekDates = (start) => {
    const week = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      week.push(day.toISOString().split("T")[0]); // Convert to yyyy-mm-dd format
    }
    return week;
  };

  console.log("gern", generateWeekDates);

  const [weekDates, setWeekDates] = useState(generateWeekDates(startDate));

  const handlePrev = () => {
    const newStart = new Date(startDate);
    const newEnd = new Date(endDate);
    newStart.setDate(startDate.getDate() - 7);
    newEnd.setDate(endDate.getDate() - 7);
    setStartDate(newStart);
    setEndDate(newEnd);
    setWeekDates(generateWeekDates(newStart));
  };

  const handleNext = () => {
    const newStart = new Date(startDate);
    const newEnd = new Date(endDate);
    newStart.setDate(startDate.getDate() + 7);
    newEnd.setDate(endDate.getDate() + 7);
    setStartDate(newStart);
    setEndDate(newEnd);
    setWeekDates(generateWeekDates(newStart));
  };

  const formatDate = (date) =>
    date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  // Filter tasks that are within the current week
  const tasksForWeek = mappedTasks.filter((task) => {
    const taskStartIdx = weekDates.indexOf(task.startDate);
    const taskEndIdx = weekDates.indexOf(task.dueDate);
    // Return true if any part of the task falls within the week.
    return !(taskStartIdx === -1 && taskEndIdx === -1);
  });
  console.log("taskforWeek", tasksForWeek);

  const handleDayClick = (date) => {
    const filteredTasks = mappedTasks.filter(
      (task) => task.startDate <= date && task.dueDate >= date
    );

    console.log(
      "Navigating to day view with date:",
      date,
      "and tasks:",
      filteredTasks
    );

    navigate("/home/calender-view-day", {
      state: { date, tasks: filteredTasks },
    });
  };

  if (loading) {
    return (
      <h3 style={{ color: "white", textAlign: "center" }}>
        Calender is Loading...
      </h3>
    );
  }

  console.log("TasksCalender");
  return (
    <div className="CalenderViewWeek_container">
      <div className="calenderView_heading">
        <h3>Task Management</h3>
        <div className="date-navigator">
          <button className="nav-button" onClick={handlePrev}>
            &lt;
          </button>
          <span className="date-range">{`${formatDate(
            startDate
          )} – ${formatDate(endDate)}, ${startDate.getFullYear()}`}</span>
          <button className="nav-button" onClick={handleNext}>
            &gt;
          </button>
        </div>
      </div>

      <div className="task-calendar">
        <div className="table_Week_container">
          <table className="calendar-table">
            <thead>
              <tr>
                <th>time</th>
                {weekDates.map((date) => (
                  <th
                    key={date}
                    className="day"
                    onClick={() => handleDayClick(date)}
                    style={{ cursor: "pointer" }}
                  >
                    {new Date(date).toLocaleDateString("en-US", {
                      weekday: "short",
                      day: "numeric",
                    })}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tasksForWeek.map((task, index) => {
                // Find the start and end index for the task based on the weekDates
                const taskStartIdx = weekDates.indexOf(task.startDate);
                const taskEndIdx = weekDates.indexOf(task.dueDate);

                // Skip rendering tasks that are completely outside the current week
                if (taskStartIdx === -1 && taskEndIdx === -1) return null;

                // Adjust start and end indices if they partially overlap with the week
                const adjustedStartIdx = taskStartIdx === -1 ? 0 : taskStartIdx;
                const adjustedEndIdx =
                  taskEndIdx === -1 ? weekDates.length - 1 : taskEndIdx;

                return (
                  <tr key={index}>
                    <td
                      style={{
                        color: "white",
                        borderRight: "1px solid #ccc",
                        borderBottom: "1px solid grey",
                      }}
                    >
                      {index + 1}
                    </td>

                    {/* Render empty cells before the task's start date */}
                    {Array(adjustedStartIdx)
                      .fill(null)
                      .map((_, idx) => (
                        <td
                          key={`empty-${idx}`}
                          style={{
                            borderRight: "1px solid grey",
                            borderBottom: "1px solid grey",
                          }}
                        ></td>
                      ))}

                    {/* Render the task with colSpan for its duration */}
                    <td
                      key={`task-${task.id}`}
                      colSpan={adjustedEndIdx - adjustedStartIdx + 1}
                      style={{
                        borderRight: "1px solid grey",
                        borderBottom: "1px solid grey",
                      }}
                    >
                      <strong
                        className={`task-item color-${task.color.toLowerCase()}`}
                        style={{ fontSize: "13px" }}
                      >
                        {task.title} , Deadline {task.dueDate}
                      </strong>
                    </td>

                    {/* Render empty cells after the task's end date */}
                    {Array(weekDates.length - adjustedEndIdx - 1)
                      .fill(null)
                      .map((_, idx, array) => (
                        <td
                          key={`empty-after-${idx}`}
                          style={{
                            borderRight:
                              idx === array.length - 1
                                ? "none"
                                : "1px solid grey",
                            borderBottom: "1px solid grey",
                          }}
                        ></td>
                      ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CalenderViewWeek;
