import React, { useState, useEffect, useRef, useContext } from "react";
import "./TaskDetails.css";
import { IoMdAddCircleOutline } from "react-icons/io";
import { MdEdit } from "react-icons/md";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import correct_icon from "../../assets/correct_icon.png";
import { UserContext } from "../../App";
import {
  faFile,
  faFilePdf,
  faFileImage,
  faFileAudio,
  faFileVideo,
} from "@fortawesome/free-solid-svg-icons";

import { Link, useLocation, useParams } from "react-router-dom";
import EditSimpleTask from "../EditSimpleTask/EditSimpleTask";
import socket from "./socket.js";
import axios from "axios";

const TaskDetails = () => {
  const { userDetails } = useContext(UserContext);
  const userId = userDetails?._id;
  const [activeTab, setActiveTab] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [files] = useState([
    {
      name: "Document.pdf",
      type: "pdf",
      url: "https://example.com/document.pdf",
    },
    { name: "Image.jpg", type: "image", url: "https://example.com/image.jpg" },
    { name: "Audio.mp3", type: "audio", url: "https://example.com/audio.mp3" },
    { name: "Video.mp4", type: "video", url: "https://example.com/video.mp4" },
    {
      name: "TextFile.txt",
      type: "text",
      url: "https://example.com/textfile.txt",
    },
  ]);

  const messagesEndRef = useRef(null); // ✅ Reference for auto-scrolling

  const { id } = useParams(); // Get task ID from URL
  const location = useLocation(); // Access passed data
  const [task, setTask] = useState(location.state); // Use state for task data

  console.log("task", task);

  // Callback function to update task data
  const handleTaskUpdate = (updatedTask) => {
    setTask(updatedTask); // Update the task state with the new data
  };

  const adminData = [
    {
      id: 1,
      firstName: "Shubham",
      lastName: "Sharma",
      profileImage: "https://via.placeholder.com/40", // Placeholder image URL
    },
    {
      id: 2,
      firstName: "Aman",
      lastName: "Gupta",
      profileImage: "https://via.placeholder.com/40", // Placeholder image URL
    },
    {
      id: 3,
      firstName: "Priya",
      lastName: "Verma",
      profileImage: "https://via.placeholder.com/40", // Placeholder image URL
    },
  ];

  const taskStatusNav = ["Description", "Attachment", "Message", "Activity"];

  // Function to get file icon based on type
  const getFileIcon = (fileType) => {
    switch (fileType) {
      case "pdf":
        return (
          <FontAwesomeIcon
            icon={faFilePdf}
            style={{ width: "100px", height: "60px" }}
          />
        );
      case "image":
        return (
          <FontAwesomeIcon
            icon={faFileImage}
            style={{ width: "100px", height: "60px" }}
          />
        );
      case "audio":
        return (
          <FontAwesomeIcon
            icon={faFileAudio}
            style={{ width: "100px", height: "60px" }}
          />
        );
      case "video":
        return (
          <FontAwesomeIcon
            icon={faFileVideo}
            style={{ width: "100px", height: "60px" }}
          />
        );
      default:
        return (
          <FontAwesomeIcon
            icon={faFile}
            style={{ width: "100px", height: "60px" }}
          />
        );
    }
  };

  const handleFileClick = (fileUrl) => {
    window.open(fileUrl, "_blank"); // Open the file in a new tab
  };

  const dueDate = task.dueDate ? new Date(task.dueDate) : null;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Low":
        return "green"; // Gray
      case "Medium":
        return "yellow"; // Blue
      case "High":
        return "red"; // Green
      default:
        return "";
    }
  };

  const fileAttachments = Array.isArray(task?.fileAttachments)
    ? task.fileAttachments.map((url) => ({
        url,
        name: url.split("/").pop(), // Extracts filename from URL
        type: url.split(".").pop(), // Extracts file extension
      }))
    : [];

  /// Chat socket code

  // const [message, setMessage] = useState("");
  // const [messages, setMessages] = useState([]);

  // // 1️⃣ Make connection with server via API on mount
  // useEffect(() => {
  //   axios
  //     .post("https://task.eltutor.in", {
  //       taskId: id,
  //       userId: userId,
  //     })
  //     .then((res) => {
  //       console.log("Connected to chat server:", res.data);
  //     })
  //     .catch((err) => console.error("Error connecting to chat server:", err));
  // }, [id, userId]);

  // // 2️⃣ Fetch messages from backend using GET API
  // useEffect(() => {
  //   axios
  //     .get(`https://task.eltutor.in/get/message/${id}`)
  //     .then((res) => {
  //       // Assuming res.data is an array of message objects
  //       setMessages(res.data);
  //       console.log("messageResponse", res.data);
  //       scrollToBottom();
  //     })
  //     .catch((err) => console.error("Error fetching messages:", err));
  // }, [id]);

  // // Listen for incoming messages via socket.io
  // useEffect(() => {
  //   // ✅ Join Task Chat Room
  //   socket.emit("join_task", { userId, id });

  //   socket.on("receive_task_message", (msg) => {
  //     setMessages((prev) => [...prev, msg]);
  //     scrollToBottom();
  //   });

  //   return () => socket.off("receive_task_message");
  // }, []);

  // // 3️⃣ Send message via socket.io with proper data structure
  // const sendMessage = () => {
  //   if (message.trim()) {
  //     const newMsg = {
  //       taskId: id,
  //       senderId: userId,
  //       message: message,
  //     };

  //     // Emit the message using socket.io
  //     socket.emit("send-message", newMsg);

  //     // Optionally update the local state (you may want to wait for acknowledgment)
  //     setMessages((prev) => [...prev, { ...newMsg, senderId: "You" }]);
  //     setMessage("");
  //     scrollToBottom();
  //   }
  // };

  // // Auto-scroll to the bottom when messages update
  // const scrollToBottom = () => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // };

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  console.log("messages", messages);

  // Auto-scroll when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Fetch Previous Messages from API
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(
          `https://taskapi.nirmaltaskmanager.com/api/get/message/${id}`
        );
        if (response?.data?.success) {
          console.log("backendMessages:", response?.data?.message);

          setMessages(response?.data?.messages);
        }
      } catch (error) {
        console.error("❌ Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, [id]);

  useEffect(() => {
    // ✅ Join Task Chat Room
    socket.emit("join_task", { userId, taskId: id });

    // ✅ Listen for Incoming Messages
    socket.on("receive_task_message", (msg) => {
      console.log("📩 New Message Received:", msg);
      setMessages((prevMessages) => [...prevMessages, msg]);
    });

    return () => {
      socket.off("receive_task_message"); // 🛑 Cleanup on Unmount
    };
  }, [userId, id]);

  // ✅ Send Message Function
  const sendMessage = () => {
    if (message.trim()) {
      socket.emit("send_task_message", {
        taskId: id,
        senderId: userId,
        message,
      });
      setMessage(""); // Clear input
    }
  };
  return (
    <div className="taskDetails_container">
      {/* // popup component */}
      {isOpen && (
        <EditSimpleTask
          setIsOpen={setIsOpen}
          task={task}
          onTaskUpdate={handleTaskUpdate}
        />
      )}

      <h3>Task Details</h3>
      <div
        className="department_details_div"
        style={{ backgroundColor: "#815200" }}
      >
        <h3>{task.taskTittle}</h3>
        <div>
          <label htmlFor="departmentName">Priority: </label>
          <p
            id="departmentName"
            style={{
              border: `1px solid ${getPriorityColor(task.priority)}`,
              color: `${getPriorityColor(task.priority)}`,
              width: "6%",
              padding: "3px 6px",
              borderRadius: "5px",
              textAlign: "center",
            }}
          >
            {task.priority}
          </p>
        </div>
        <div>
          <label htmlFor="departmentDescription">Due date: </label>
          <p id="departmentDescription">{dueDate.toLocaleDateString()}</p>
        </div>
        <div>
          <label htmlFor="departmentDescription">Status: </label>
          <p id="departmentDescription">{task.status}</p>
        </div>
        {/* <div>
          <label htmlFor="departmentDescription">Created by </label>
          <p id="departmentDescription">Subham</p>
        </div>
        <div>
          <label htmlFor="departmentName">Assignees: </label>
          <div className="admin_profile_div">
            {adminData.map((admin, index) => (
              <div className="admin_in_charge" key={index}>
                <div>
                  <img src="" alt="profile" />
                </div>
                <div className="departmentDetails_profile_name">
                  <div>Vikas</div>
                  <div>Verma</div>
                </div>
              </div>
            ))}
            <IoMdAddCircleOutline style={{ width: "35px", height: "40px" }} />
          </div>
        </div> */}
        <div
          className="departmentDetials_edit_btn"
          onClick={() => setIsOpen(true)}
        >
          <MdEdit />
          {"    "}
          Edit
        </div>
      </div>

      <div className="taskDetails_description_div">
        <div className="taskDetails_btns">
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
        <div className="task_detail_description_content">
          {/* Description */}
          <div
            style={{
              display: activeTab === 0 ? "block" : "none",
              padding: "2px 30px",
            }}
          >
            <h3 style={{ margin: "15px 20px" }}>Task Managment</h3>
            {task.description} <br />
          </div>
          {/* Attachments */}
          <div style={{ display: activeTab === 1 ? "block" : "none" }}>
            <h3 style={{ margin: "15px 20px" }}>Files</h3>
            <ul style={{ listStyleType: "none", padding: "20px" }}>
              {fileAttachments && fileAttachments.length > 0 ? (
                fileAttachments.map((file, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "20px",
                    }}
                  >
                    <div
                      style={{ cursor: "pointer", marginRight: "10px" }}
                      onClick={() => handleFileClick(file.url)}
                    >
                      {getFileIcon(file?.type)}{" "}
                      {/* Display the correct file icon */}
                    </div>
                    <span>{file?.name}</span> {/* Display file name */}
                  </li>
                ))
              ) : (
                <p>No attachments available</p>
              )}
            </ul>
          </div>

          {/* Message */}
          <div
            style={{
              display: activeTab === 2 ? "block" : "none",
              padding: "0px",
              // overflow: "hidden",
            }}
          >
            {/* <div style={styles.container}>
              <div style={styles.chatBox}>
                {messages.map((msg, index) => (
                  <div key={index} style={styles.message}>
                    {msg.senderId
                      ? msg.senderId === "You"
                        ? `You: ${msg.message}`
                        : `${msg.senderId}: ${msg.message}`
                      : msg}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              <div style={styles.inputContainer}>
                <input
                  type="text"
                  style={styles.input}
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button style={styles.button} onClick={sendMessage}>
                  Send
                </button>
              </div>
            </div> */}

            <div>
              <div className="chat-container">
                {messages.length > 0 ? (
                  messages.map((msg, index) => {
                    // Use senderInfo directly from the message (provided by backend)
                    const senderInfo = msg?.senderInfo;
                    console.log("searchInfo", senderInfo);
                    const isOwnMessage = msg.senderId === userId;

                    return (
                      <div
                        key={index}
                        className={`chat-message ${
                          isOwnMessage ? "own" : "received"
                        }`}
                      >
                        {/* Use senderInfo.profilePicture (no fallback) */}
                        {!isOwnMessage && (
                          <div className="message-details">
                            <img
                              src={senderInfo?.profilePicture} // Directly use the URL from backend
                              alt="Profile"
                              className="profile-image"
                            />
                            <div className="message-details-name-id">
                              <p> {senderInfo?.name}</p>
                              <p>{senderInfo?.userId}</p>
                            </div>
                          </div>
                        )}

                        <div className="bubble">
                          <div className="message-text">{msg.message}</div>
                          <div className="message-time">
                            {new Date(msg.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>

                        {/* <span className="message-text">{msg?.message}</span> */}
                      </div>
                    );
                  })
                ) : (
                  <p className="no-messages">No messages yet.</p>
                )}
                <div ref={messagesEndRef} />
              </div>
              <div className="chat-input-container">
                <input
                  type="text"
                  value={message}
                  className="chat-input"
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                />
                <button className="send-button" onClick={sendMessage}>
                  Send
                </button>
              </div>
            </div>
          </div>
          {/* Activity */}
          <div style={{ display: activeTab == 3 ? "block" : "none" }}>
            <h4 style={{ margin: "15px 20px" }}>Task Activity</h4>
            {task.updatedBy.map((history, index) => (
              <div className="activity_div" key={index}>
                <div>
                  <img src={correct_icon} alt="" />
                </div>
                <div>
                  <h3>{history.name}</h3>
                  <p style={{ margin: "5px 0px", color: "#B2B2B2" }}>
                    {history.message}
                  </p>
                  <p style={{ fontSize: "small", color: "#AEB9E1" }}>
                    {new Date(history.updatedAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    // position: "fixed",
    height: "255px",
    backgroundColor: "white",
    padding: "10px",
    // width: "50%",
    margin: "auto",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  chatBox: {
    height: "190px",
    overflowY: "auto",
    borderBottom: "2px solid #ddd",
    marginBottom: "10px",
    padding: "10px",
  },
  message: {
    display: "flex",
    color: "black",
    padding: "10px",
    backgroundColor: "white",
    margin: "5px 0",
    borderRadius: "5px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  inputContainer: {
    display: "flex",
    marginTop: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px 0 0 5px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "0 5px 5px 0",
    cursor: "pointer",
  },
};

export default TaskDetails;
