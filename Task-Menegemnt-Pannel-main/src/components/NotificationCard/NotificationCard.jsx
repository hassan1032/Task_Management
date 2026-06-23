import React from "react";
import correct_icon from "../../assets/correct_icon.png";

const NotificationCard = ({ title, message, time }) => {
  function convertToISTAndTimeAgo(utcTimestamp) {
    const utcDate = new Date(utcTimestamp);

    // Convert to IST (UTC + 5:30)
    const istOffset = 5.5 * 60 * 60 * 1000; // 5 hours 30 minutes in milliseconds
    const istDate = new Date(utcDate.getTime() + istOffset);

    // Get current time in IST
    const now = new Date();
    const nowIST = new Date(now.getTime() + istOffset);

    // Calculate time difference in minutes
    const timeDiff = nowIST - istDate;
    const minutesAgo = Math.floor(timeDiff / (1000 * 60));

    // Convert to hours if 60 minutes or more
    let timeAgo = "";
    if (minutesAgo < 60) {
      timeAgo = `${minutesAgo} min${minutesAgo > 1 ? "s" : ""} ago`;
    } else {
      const hoursAgo = Math.floor(minutesAgo / 60);
      timeAgo = `${hoursAgo} hr${hoursAgo > 1 ? "s" : ""} ago`;
    }

    return {
      istTime: istDate.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      timeAgo,
    };
  }

  function convertToISTAndTimeAgo(utcTimestamp) {
    const utcDate = new Date(utcTimestamp);

    // Convert to IST (UTC + 5:30)
    const istOffset = 5.5 * 60 * 60 * 1000; // 5 hours 30 minutes in milliseconds
    const istDate = new Date(utcDate.getTime() + istOffset);

    // Get current time in IST
    const now = new Date();
    const nowIST = new Date(now.getTime() + istOffset);

    // Calculate time difference in minutes
    const timeDiff = nowIST - istDate;
    const minutesAgo = Math.floor(timeDiff / (1000 * 60));

    // Determine the appropriate time ago format
    let timeAgo = "";
    if (minutesAgo < 60) {
      timeAgo = `${minutesAgo} min${minutesAgo !== 1 ? "s" : ""} ago`;
    } else if (minutesAgo < 1440) {
      // Less than 24 hours
      const hoursAgo = Math.floor(minutesAgo / 60);
      timeAgo = `${hoursAgo} hr${hoursAgo !== 1 ? "s" : ""} ago`;
    } else {
      const daysAgo = Math.floor(minutesAgo / 1440);
      timeAgo = `${daysAgo} day${daysAgo !== 1 ? "s" : ""} ago`;
    }

    return {
      istTime: istDate.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      timeAgo,
    };
  }

  // Example Usage
  const result = convertToISTAndTimeAgo(time);
  console.log(result);

  // // Example Usage
  // const utcTimestamp = time; // 1 hour 30 minutes ago in IST
  // const result = convertToISTAndTimeAgo(utcTimestamp);

  // console.log("IST Time:", result.istTime);
  // console.log("Time Ago:", result.timeAgo);

  return (
    <div className="notificationCard_container">
      <div className="notificationCard_img">
        <img src={correct_icon} alt="" />
      </div>
      <div className="notificationCard_content">
        <h3>{title}</h3>
        <p style={{ fontSize: "14px", width: "93%" }}>{message}</p>
      </div>
      <p className="notification_time">{result.timeAgo}</p>
    </div>
  );
};

export default NotificationCard;
