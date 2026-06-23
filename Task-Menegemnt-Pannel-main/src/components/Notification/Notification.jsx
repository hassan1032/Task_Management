import React, { useContext } from "react";
import { useEffect, useState } from "react";
import "../ViewTeamMembers/ViewTeamMembers.css";
import "./Notification.css";
import NotificationCard from "../NotificationCard/NotificationCard";
import BASEURL from "../../routes/Api";
import axios from "axios";
import { UserContext } from "../../App";

const Notification = () => {
  const { setUnReadNotification } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // console.log("unReadCountmessage", unReadNotification);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem("token"); // Get token from localStoarge
        if (!token) {
          return;
        }
        setLoading(true);
        const response = await axios.get(`${BASEURL}get/activity`, {
          headers: {
            Authorization: `Bearer ${token}`, // Pass token in the headers
          },
        });
        console.log(response?.data?.data);
        setNotifications(response?.data?.data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.log("Error fetching Notifications", error);
      }
    };

    fetchNotifications();
  }, []);

  // onsole.log("unReadCountmessage", unReadNotification);

  useEffect(() => {
    if (notifications.length === 0) return; // Ensure notifications are available before sending seen request
    const fetchNotificationsSeen = async () => {
      try {
        const token = localStorage.getItem("token"); // Get token from localStoarge
        if (!token) {
          return;
        }

        const idsArray = notifications.map((notification) => notification._id);
        if (idsArray.length === 0) {
          console.warn("No activity IDs provided. Skipping API call.");
          return;
        }

        const response = await axios.post(
          `${BASEURL}message/seen`,
          { ids: idsArray },
          {
            headers: {
              Authorization: `Bearer ${token}`, // Pass token in the headers
            },
          }
        );

        setUnReadNotification(response?.data?.unreadCount);
      } catch (error) {
        console.log("Error fetching Notifications Seen", error);
      }
    };

    fetchNotificationsSeen();
  }, [notifications]);

  if (loading) {
    return (
      <p style={{ color: "white", textAlign: "center" }}>
        Loading Notifications...
      </p>
    );
  }

  return (
    <div className="notification_container">
      <div className="team_member_search_heading">
        <h3 style={{ margin: "10px" }}>Notifications</h3>
      </div>

      <div className="notification_row_div">
        {notifications.map((items, index) => (
          <NotificationCard
            title={items.title}
            message={items.message}
            time={items.timestamp}
            key={index}
          />
        ))}
      </div>
    </div>
  );
};

export default Notification;
