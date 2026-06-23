import React, { useState, useEffect } from "react";
import "../CreateNewTask/CreateNewTask.css";
import { Link } from "react-router-dom";
import { IoMdPerson } from "react-icons/io";
import BASEURL from "../../routes/Api";
import { toast } from "react-toastify";
import axios from "axios";
import { MdCancel } from "react-icons/md";
const EditSimpleTask = ({ setIsOpen, task, onTaskUpdate }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    taskTittle: "",
    description: "",
    assignee: "",
    priority: "",
    taskDate: "",
    dueDate: "",
    color: "",
    // frequency: "Simple",
    // fileAttachment: selectedFiles,
  });

  // Load task data when component mounts or task changes
  useEffect(() => {
    if (task) {
      setData({
        taskTittle: task.taskTittle || "",
        description: task.description || "",
        assignee: task.assignee || "",
        priority: task.priority || "",
        taskDate: task.taskDate ? formatToYYYYMMDD(task.taskDate) : "",
        dueDate: task.dueDate ? formatToYYYYMMDD(task.dueDate) : "",
        color: task.color || "",
      });

      if (task.fileAttachments) {
        setSelectedFiles(
          task.fileAttachments.map((fileUrl) => ({
            name: fileUrl.split("/").pop(), // Extracts the file name
            url: fileUrl, // Keep the URL if you need to download it later
          }))
        );
      }
    }
  }, [task]);

  const formatToYYYYMMDD = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toISOString().split("T")[0]; // Extract YYYY-MM-DD part
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;

    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const formatToIndianDate = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`; // Converts YYYY-MM-DD to DD-MM-YYYY
  };

  console.log("data", data, selectedFiles);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    // Format the dates before sending
    const taskDateFormatted = formatToIndianDate(data?.taskDate);
    const dueDateFormatted = formatToIndianDate(data?.dueDate);

    console.log("Formatted Start Date:", taskDateFormatted);
    console.log("Formatted Due Date:", dueDateFormatted);

    const formData = new FormData();
    formData.append("taskTittle", data.taskTittle);
    formData.append("description", data.description);
    formData.append("assignee", data.assignee);
    formData.append("priority", data.priority);
    formData.append("taskDate", taskDateFormatted);
    formData.append("dueDate", dueDateFormatted);
    formData.append("color", data.color);

    selectedFiles.forEach((file) => {
      formData.append("fileAttachments", file);
    });

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("User not authenticated");
        return;
      }
      const response = await axios.put(
        `${BASEURL}update/task/admin/${task._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("Response:", response.data);
      toast.success(response.data.message);
      setLoading(false);
      setIsOpen(false); // Close the popup

      // Invoke the callback function with the updated task data
      onTaskUpdate(response.data.data);
      setData({
        taskTittle: "",
        description: "",
        assignee: "",
        priority: "",
        taskDate: "",
        dueDate: "",
        color: "",
      });
      setSelectedFiles([]);
    } catch (error) {
      toast.error(error.response?.data?.message);
      console.error("Error submitting form:", error);
      setLoading(false);
    }
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };
  // const handleFileDelete = (index) => {
  //   selectedFiles.splice(index, 1);
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleFileDelete = (index) => {
    setSelectedFiles((prevFiles) => {
      const newFiles = [...prevFiles];
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  //   console.log("taskId", task._id);

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="cancel_popup_div">
          <h3>Update Single Task</h3>
          <MdCancel
            style={{
              width: "20px",
              height: "20px",
              color: "red",
              cursor: "pointer",
            }}
            onClick={() => setIsOpen(false)}
          />
        </div>

        <div className="createNewTask_form">
          <form
            onSubmit={handleSubmit}
            className="createNewTask_form
            "
            style={{ border: "none" }}
          >
            <div>
              <label htmlFor="taskTittle">
                <IoMdPerson /> Task Title:
              </label>
              <input
                type="text"
                name="taskTittle"
                id=""
                placeholder="Task title"
                value={data.taskTittle}
                onChange={handleChange}
                required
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
                value={data.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <div>
              <label htmlFor="assignee">
                <IoMdPerson /> Assignee:
              </label>
              <input
                type="text"
                name="assignee"
                id=""
                placeholder="Assignee"
                value={data.assignee}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="priority">
                <IoMdPerson /> Priority:
              </label>
              <select
                name="priority"
                id=""
                value={data.priority}
                onChange={handleChange}
                style={{ padding: "5px " }}
                required
              >
                <option value="" disabled>
                  Select a Priority
                </option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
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
                required
                style={{ padding: "5px " }}
              >
                <option value="" disabled>
                  Select a color
                </option>
                <option value="Red">Red</option>
                <option value="Green">Green</option>
                <option value="Blue">Blue</option>
                <option value="Yellow">Yellow</option>
                <option value="Pink">Pink</option>
              </select>
            </div>

            <div>
              <label htmlFor="taskDate">
                <IoMdPerson /> Start Date:
              </label>
              <input
                type="date"
                name="taskDate"
                id=""
                placeholder="Start Date"
                style={{ color: "white" }}
                value={data.taskDate}
                onChange={handleDateChange}
                required
              />
            </div>
            <div>
              <label htmlFor="dueDate">
                <IoMdPerson /> Due Date:
              </label>
              <input
                type="date"
                name="dueDate"
                id=""
                placeholder="due Date"
                value={data?.dueDate}
                onChange={handleDateChange}
                required
              />
            </div>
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
                disabled={loading}
              >
                {loading ? "Submitting..." : "Update Task"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditSimpleTask;
