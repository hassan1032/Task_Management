import "./App.css";
import { createContext, useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
// import CountTask from "./components/CountTask/CountTask";
// import Navbar from "./components/Navbar/Navbar";
// import RightContainer from "../../components/RightContainer/RightContainer";
import RightContainer from "../src/components/RightContainer/RightContainer";
import Sidebar from "../src/components/Sidebar/Sidebar";
import Login from "./components/Login/Login";
import TaskOverview from "./components/TaskOverview";
import ViewAllTasks from "./components/ViewAllTasks/ViewAllTasks";
import ViewTeamMemberCard from "./components/ViewTeamMemberCard/ViewTeamMemberCard";
import ViewTeamMembers from "./components/ViewTeamMembers/ViewTeamMembers";
import Notification from "./components/Notification/Notification";
import ProfileAccountSettings from "./components/ProfileAccountSettings/ProfileAccountSettings";
import CreateNewTask from "./components/CreateNewTask/CreateNewTask";
import ProtectedRoute from "./routes/ProtectedRoute";
import axios from "axios";
import { toast } from "react-toastify";
import BASEURL from "./routes/Api.js";

const UserContext = createContext();

function App() {
  const [userDetails, setUserDetails] = useState(null);
  const [role, setRole] = useState("");
  // Create a state for token that initializes from localStorage
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [tasks, setTasks] = useState([]);
  const [unReadNotification, setUnReadNotification] = useState(0);
  const [CountsData, setCountsData] = useState([]);

  useEffect(() => {
    // Retrieve the role from localStorage (if exists)
    const storedRole = localStorage.getItem("role");
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  // for User Details
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const token = localStorage.getItem("token"); // Get token from localStoarge
        if (!token) {
          return;
        }

        const response = await axios.get(`${BASEURL}get/by/id/admin/auth`, {
          headers: {
            Authorization: `Bearer ${token}`, // Pass token in the headers
          },
        });

        // console.log("api comming", response.data.data.name);

        setUserDetails(response?.data?.data);

        // toast.success("User details Fetched Successfully");
      } catch (error) {
        if (error?.response && error?.response?.status === 500) {
          // Handle invalid token (unauthorized access)
          console.warn("Invalid token detected, logging out...");
          localStorage.removeItem("token"); // Clear token
          setToken(""); // Update state
          setUserDetails(null); // Reset user details
        } else {
          toast.error(
            error.response?.data?.message || "Error fetching user details"
          );
        }
      }
    };

    fetchUserDetails();
  }, [token, setUserDetails]);

  useEffect(() => {
    const fetchNotificationsCount = async () => {
      try {
        const token = localStorage.getItem("token"); // Get token from localStoarge
        if (!token) {
          return;
        }
        const response = await axios.get(`${BASEURL}get/unread/activity`, {
          headers: {
            Authorization: `Bearer ${token}`, // Pass token in the headers
          },
        });
        setCountsData(response?.data);
        setUnReadNotification(response?.data?.unreadCount);
      } catch (error) {
        console.log("Error fetching Notifications", error);
      }
    };

    fetchNotificationsCount();
  }, []);
  return (
    <>
      <UserContext.Provider
        value={{
          role,
          setRole,
          userDetails,
          setUserDetails,
          token,
          setToken,
          tasks,
          setTasks,
          unReadNotification,
          setUnReadNotification,
          CountsData,
        }}
      >
        <Routes>
          <Route path={"/"} element={<Login />} />
          <Route
            path={"/home/*"}
            element={
              <ProtectedRoute>
                <div className="container">
                  <div className="left-container">
                    <Sidebar />
                  </div>
                  <div className="right-container">
                    <RightContainer />
                  </div>
                </div>
              </ProtectedRoute>
            }
          >
            {/* <Route path="task-overview" element={<TaskOverview />} /> */}

            {/* <Route path="view-all-tasks" element={<ViewAllTasks/>} /> */}

            {/* <Route path="view-team-members" element={<ViewTeamMembers/>} /> */}

            {/* <Route path="notification" element={<Notification/>} /> */}

            {/* <Route
            path="profile/account-settings"
            element={<ProfileAccountSettings />}
          /> */}

            {/* <Route
            path="create-new-task"
            element={<CreateNewTask />}
          /> */}
          </Route>
        </Routes>
      </UserContext.Provider>
    </>
  );
}

export default App;
export { UserContext };
