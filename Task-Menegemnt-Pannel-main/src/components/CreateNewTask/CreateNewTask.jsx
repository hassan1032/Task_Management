import React, { useState } from "react";
import "./CreateNewTask.css";
import { IoMdPerson } from "react-icons/io";
import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import DatePicker from "react-multi-date-picker";
import { toast } from "react-toastify";
import axios from "axios";
import BASEURL from "../../routes/Api";

const CreateNewTask = () => {
  const [goNext, setGoNext] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [frequency, setFrequency] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [selectedMonths, setSelectedMonths] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dates, setDates] = useState([]);
  const [data, setData] = useState({
    taskTittle: "",
    description: "",
    assignee: "",
    priority: "",
    color: "",
    isScheduled: "true",
    repeatEvery: "",
    duration: "",
  });

  console.log("liveTask :", data);
  console.log("selectedDays", selectedDays);
  console.log("selectedMonths", selectedMonths);
  console.log("selectedfiles", selectedFiles);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("taskTittle", data.taskTittle);
    formData.append("description", data.description);
    formData.append("assignee", data.assignee);
    formData.append("priority", data.priority);
    formData.append("startDate", dates);
    formData.append("color", data.color);
    formData.append("isScheduled", data.isScheduled);
    formData.append("repeatEvery", data.repeatEvery);
    formData.append("duration", data.duration);
    formData.append("frequency", frequency);
    formData.append("days", selectedDays);
    formData.append("months", selectedMonths);

    selectedFiles.forEach((file) => {
      formData.append("fileAttachments", file);
    });
    console.log("formdata:", Object.fromEntries(formData));

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("User is not Authenticated");
        return;
      }
      const response = await axios.post(
        `${BASEURL}create/sedule/task/admin`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success(response.data.message);
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message);
      console.error("Error submitting form:", error);
      setLoading(false);
    }
  };

  const handleDateChange = (selectedDates) => {
    const formattedDates = selectedDates.map((date) =>
      date.format("DD-MM-YYYY")
    );
    setData((prevData) => ({
      ...prevData,
      startDate: formattedDates.join(", "), // Update with formatted dates
    }));
    setDates(formattedDates); // Also update the dates state if needed
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };
  // const handleFileDelete = (index) => {
  //   selectedFiles.splice(index, 1);
  // };

  const handleFileDelete = (index) => {
    setSelectedFiles((prevFiles) => {
      const newFiles = [...prevFiles];
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  const allDays = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];

  const allMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleFrequencyChange = (value) => {
    setFrequency(value);

    if (value === "Daily") {
      setSelectedDays(allDays); // ✅ Select all days automatically
    } else if (value === "Weekly") {
      setSelectedDays([]); // ✅ Clear selection for manual selection
    } else if (value === "Monthly") {
      setSelectedDays([]); // ✅ Clear selected days
      setSelectedMonths([]); // ✅ Allow manual selection of months
    } else {
      setSelectedDays([]);
      setSelectedMonths([]);
    }
  };

  const handleCheckboxChange = (day) => {
    setSelectedDays(
      (prev) =>
        prev.includes(day)
          ? prev.filter((d) => d !== day) // Uncheck if already selected
          : [...prev, day] // Add if not selected
    );
  };

  const handleMonthChange = (month) => {
    setSelectedMonths(
      (prev) =>
        prev.includes(month)
          ? prev.filter((m) => m !== month) // Uncheck if already selected
          : [...prev, month] // Add if not selected
    );
  };

  return (
    <div className="createNewTask_container">
      <div className="createNewTask_heading">
        <h3>Create Recurrence Task</h3>
        <div className="createNewTask_buttons">
          {/* <button type="submit">
            <Link to={"/home/bulk-task"}>Bulk Task</Link>
          </button> */}
          <Link
            style={{ textDecoration: "none", color: "inherit" }}
            to={"/home/create-new-task-schedule"}
          >
            <button type="submit"> Single Task</button>
          </Link>
        </div>
      </div>

      <div className="createNewTask_form">
        <div className="Schedule_Task_div">
          <h5 onClick={(e) => setGoNext(false)} style={{ cursor: "pointer" }}>
            <span className="one_two_icon">1</span> Task Detail
          </h5>
          <IoIosArrowForward style={{ color: "grey" }} />
          <h5>
            <span
              className="one_two_icon"
              style={{ backgroundColor: `${goNext ? "blue" : "grey"}` }}
            >
              2
            </span>{" "}
            Schedule
          </h5>
          <IoIosArrowForward style={{ color: "grey" }} />
        </div>
        <form
          className="createNewTask_form
        "
          style={{ border: "none" }}
        >
          {!goNext && (
            <>
              <div>
                <label htmlFor="taskTitle">
                  <IoMdPerson /> Task Title:
                </label>
                <input
                  type="text"
                  name="taskTittle"
                  id=""
                  placeholder="Task title"
                  value={data.taskTittle}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="description">
                  <IoMdPerson /> Desciption:
                </label>
                <textarea
                  name="description"
                  id=""
                  placeholder="Desciption..."
                  style={{ paddingBottom: "25px" }}
                  value={data.description}
                  onChange={handleChange}
                ></textarea>
              </div>
              <div>
                <label htmlFor="Assignee">
                  <IoMdPerson /> Assignee:
                </label>
                <input
                  type="text"
                  name="assignee"
                  id=""
                  placeholder="Assignee"
                  value={data.assignee}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="Priority">
                  <IoMdPerson /> Priority:
                </label>
                <select
                  name="priority"
                  id=""
                  value={data.priority}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select a Priority
                  </option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              {/* <div>
                <label htmlFor="fileAttachments">
                  <IoMdPerson /> File Attachments:
                </label>
                <input
                  type="file"
                  name="fileAttachments"
                  placeholder="Upload File"
                  style={{ paddingBottom: "50px" }}
                />
              </div> */}
              <div className="selected_input_file">
                <label htmlFor="fileAttachments">
                  <IoMdPerson /> File Attachments:
                </label>
                <input
                  type="file"
                  name="fileAttachments"
                  placeholder="Upload File"
                  style={{ paddingBottom: "50px" }}
                  onChange={handleFileChange}
                  multiple
                />

                {selectedFiles.length > 0 && (
                  <div className="createNewTaskSchedule_selectedfiles">
                    <ul>
                      {selectedFiles.map((file, index) => (
                        <li key={index}>
                          {file.name} {"   "}
                          <span
                            style={{
                              margin: "0px 5px",
                              color: "red",
                              cursor: "pointer",
                            }}
                            onClick={() => handleFileDelete(index)}
                          >
                            X
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className="btn_createTasksComp"
                  onClick={() => setGoNext(true)}
                >
                  Go Next
                </button>
              </div>
            </>
          )}

          {/* schedule task */}

          {goNext && (
            <>
              <div>
                <label htmlFor="Frequency">
                  <IoMdPerson /> Frequency:
                </label>
                <div className="freq_btn">
                  {["Daily", "Weekly", "Monthly"].map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      style={{
                        backgroundColor:
                          frequency === freq ? "blue" : "#4e4b4b",
                        color: "white",
                        padding: "5px 10px",
                        margin: "5px",
                        borderRadius: "5px",
                        border: "none",
                        cursor: "pointer",
                      }}
                      onClick={() => handleFrequencyChange(freq)}
                    >
                      {freq.charAt(0).toUpperCase() + freq.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              {/* Show checkboxes for Daily & Weekly */}
              {(frequency === "Daily" || frequency === "Weekly") && (
                <div>
                  <label htmlFor="days">
                    <IoMdPerson /> Select Days:
                  </label>
                  <div className="freq_btn">
                    {allDays.map((day) => (
                      <div key={day}>
                        <input
                          type="checkbox"
                          id={day}
                          name={day}
                          checked={selectedDays.includes(day)} // ✅ Keep checked for "Daily", allow manual selection for "Weekly"
                          onChange={() => handleCheckboxChange(day)}
                        />
                        <label htmlFor={day}>
                          {day.charAt(0).toUpperCase() + day.slice(1)}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {frequency === "Monthly" && (
                <div>
                  <label htmlFor="months">
                    <IoMdPerson /> Select Months:
                  </label>
                  <div className="freq_btn">
                    {allMonths.map((month) => (
                      <div key={month}>
                        <input
                          type="checkbox"
                          id={month}
                          name={month}
                          checked={selectedMonths.includes(month)}
                          onChange={() => handleMonthChange(month)}
                        />
                        <label htmlFor={month}>{month}</label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="reapeatEvery">
                  <IoMdPerson /> Reapeat Every:
                </label>

                <input
                  type="Number"
                  name="repeatEvery"
                  id="ReapeatEvery"
                  placeholder="Reapeat days"
                  value={data.repeatEvery}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="startDate">
                  <IoMdPerson /> Start Date:
                </label>
                <div className="date_picker">
                  <DatePicker
                    multiple
                    format="DD-MM-YYYY"
                    placeholder="Select multiple dates"
                    name="startDate"
                    value={dates}
                    onChange={handleDateChange}
                    style={{ width: "378%", height: "34.40px" }}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="duration">
                  <IoMdPerson /> Duration:
                </label>

                <input
                  type="Number"
                  name="duration"
                  id="duration"
                  placeholder="Set task length Example 1,2,3 Days"
                  value={data.duration}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="color">
                  <IoMdPerson /> Color:
                </label>
                <select
                  name="color"
                  id=""
                  value={data.color}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select a Color
                  </option>
                  <option value="Red">Red</option>
                  <option value="Green">Green</option>
                  <option value="Blue">Blue</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Pink">Pink</option>
                </select>
              </div>

              <div>
                <button
                  style={{ padding: "10px 60px", marginTop: "70px" }}
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn_createTasksComp"
                >
                  {loading ? "Submitting..." : "Create Task"}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default CreateNewTask;
