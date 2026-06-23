import React, { useContext } from "react";
import "./Sidebar.css";
import { Link, Navigate } from "react-router-dom";
import {
  AiOutlineDashboard,
  AiOutlineUser,
  AiOutlineSetting,
} from "react-icons/ai";
import { IoIosSettings } from "react-icons/io";
import { FaEuroSign } from "react-icons/fa";
import SidebarItems from "../SidebarItems/SidebarItems";
import { IoIosNotifications } from "react-icons/io";
import { IoLogoTwitter } from "react-icons/io";
import { SlCalender } from "react-icons/sl";
import { use } from "react";
import { UserContext } from "../../App";
import { IoLogOut } from "react-icons/io5";

const Sidebar = () => {
  const { role, unReadNotification } = useContext(UserContext);

  //for Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) localStorage.removeItem("token");
    localStorage.removeItem("role");
    Navigate("/login");
  };
  const menuItems = [
    // {
    //   id: 1,
    //   name: "Dashboard",
    //   icon: <AiOutlineDashboard />,
    //   path: "/home/task-overview",
    // },
    {
      id: 2,
      name: "Task Management",
      icon: <AiOutlineUser />,
      path: "/task-management",
    },
    {
      id: 3,
      name: "Team Management",
      icon: <AiOutlineSetting />,
      path: "/team-managment",
    },
    // {
    //   id: 4,
    //   name: "Calender Management",
    //   icon: <FaEuroSign />,
    //   path: "/calender-managment",
    // },
    { id: 5, name: "Profile", icon: <IoIosSettings />, path: "/settings" },
  ];

  // Add Admin Management only if the logged-in user is a super admin
  // const role = "admin";
  if (role === "superAdmin") {
    menuItems.unshift({
      id: 6,
      name: "Admin Managment",
      icon: <AiOutlineDashboard />,
      path: "/admin-managment",
    });

    // console.log("admin feature added sucessfully");
  }
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <IoLogoTwitter />
        <h3>Task Manager</h3>
      </div>
      <Link
        style={{ textDecoration: "none", color: "white" }}
        to={"/home/task-overview"}
      >
        <div className="notification_link">
          <div>
            <AiOutlineDashboard />
          </div>
          <div>Dashboard</div>
        </div>
      </Link>
      {menuItems.map((item, index) => (
        <div key={index}>
          <SidebarItems item={item} />
        </div>
      ))}

      <Link
        style={{ textDecoration: "none", color: "white" }}
        to={"/home/calender-view-week"}
      >
        <div className="notification_link">
          <div>
            <SlCalender />
          </div>{" "}
          Calender Managment
        </div>
      </Link>
      <Link
        style={{ textDecoration: "none", color: "white" }}
        to={"/home/notification"}
      >
        <div className="notification_link">
          <div>
            <IoIosNotifications />
          </div>{" "}
          Notificaton
          {unReadNotification > 0 && (
            <span className="bell_count">{unReadNotification}</span>
          )}
        </div>
      </Link>
      <Link style={{ textDecoration: "none", color: "white" }} to={""}>
        <div className="notification_link" onClick={handleLogout}>
          <div>
            <IoLogOut />
          </div>{" "}
          Logout
        </div>
      </Link>
    </div>
  );
};

export default Sidebar;
