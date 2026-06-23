import React, { useState, useEffect } from "react";
import "../AddNewMembers/AddNewMembers.css";
import { IoMdPerson } from "react-icons/io";
import { CiCamera } from "react-icons/ci";
import axios from "axios";
import { toast } from "react-toastify";
import BASEURL from "../../routes/Api";
import { MdCancel } from "react-icons/md";

const EditMember = ({ selectedMember, setIsOpen, onMemberUpdate }) => {
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: "",
    password: "",
    confirmPassword: "",
    email: "",
    username: "",
    mobileNo: "",
    shortDescription: "",
    destination: "",
    department: "",
    profilePicture: null,
  });

  useEffect(() => {
    if (selectedMember) {
      setData({
        name: selectedMember.name || "",
        password: selectedMember.password || "",
        confirmPassword: selectedMember.confirmPassword || "",
        email: selectedMember.email || "",
        username: selectedMember.username || "",
        mobileNo: selectedMember.mobileNo || "",
        shortDescription: selectedMember.shortDescription || "",
        destination: selectedMember.destination || "",
        department: selectedMember.department || "",
        profilePicture: selectedMember.profilePicture || null,
      });
    }
  }, [selectedMember]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };
  console.log(data);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate the profile photo
    if (!data.profilePicture) {
      toast.error("Please upload a profile photo.");
      setLoading(false);
      return;
    }

    // Check if form is valid before proceeding
    if (!e.target.checkValidity()) {
      // If the form is not valid, prevent submission
      e.stopPropagation();
      toast.error("Please fill all required fields.");
      setLoading(false);
      return;
    }

    const formData = new FormData();

    for (const [key, value] of Object.entries(data)) {
      formData.append(key, value);
    }

    if (data.profilePicture) {
      formData.append("profilePicture", data.profilePicture);
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("User not authenticated");
        return;
      }
      const response = await axios.put(
        `${BASEURL}update/profile/user/${selectedMember._id}`,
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
      setIsOpen(false);
      // Invoke the callback function with the updated task data
      onMemberUpdate(response.data.data);
      console.log("update response", response.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Went Something Wrong");
      console.log("failed registration");
      setLoading(false);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Create a preview URL for the uploaded image
      const imageUrl = URL.createObjectURL(file);
      console.log("my url", imageUrl);
      setProfilePhoto(imageUrl);
      setData((prevData) => ({ ...prevData, profilePicture: file }));
    }
  };

  const handleRemovePhoto = () => {
    setProfilePhoto(null); // Reset the profile photo
  };
  console.log("selectedMember", selectedMember);

  return (
    <div className="popup-overlay">
      <div className="popup-content" style={{ width: "950px", color: "white" }}>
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
        <div
          className="addNewMembers_container"
          style={{ margin: "0px", padding: "0px" }}
        >
          <form onSubmit={handleSubmit} className="addNewMember_form_container">
            <div className="profile_photo_div">
              <label htmlFor="upload_photo">
                {" "}
                <IoMdPerson /> Profile Photo:{" "}
              </label>
              <div
                className="profile_photo_edit_div"
                id="upload_photo"
                style={{
                  position: "relative",
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                  backgroundColor: "#f0f0f0",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {/* Image or Placeholder */}
                <div></div>

                <img
                  src={
                    profilePhoto ||
                    (selectedMember && selectedMember.profilePicture)
                  }
                  alt="Profile"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />

                {/* Upload Photo Button */}
                <label
                  htmlFor="profilePhoto"
                  style={{
                    height: "100px",
                    width: "100px",
                    position: "absolute",
                    // backgroundColor: "#1f1f1f",
                    color: "#fff",
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",

                    borderRadius: "50%",
                    fontSize: "15px",
                    cursor: "pointer",
                    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <CiCamera
                    style={{
                      color: "grey",
                      width: "40px",
                      height: "40px",
                      opacity: "0.4",
                    }}
                  />
                </label>
                <input
                  id="profilePhoto"
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
              </div>
              {/* Edit Button on Top Right */}
              <button
                onClick={handleRemovePhoto}
                style={{
                  backgroundColor: "#1f1f1f",
                  color: "#fff",
                  border: "1px solid white",
                  borderRadius: "20%",
                  width: "50px",
                  height: "30px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "12px",
                  cursor: "pointer",
                  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                }}
              >
                ✎ Edit
              </button>
            </div>

            {/* form feilds */}
            <div
              className="addNewMembers_inputField_div"
              style={{ gap: "20px" }}
            >
              <div>
                <div>
                  <label htmlFor="name">
                    <IoMdPerson /> Name:{" "}
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={data.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                {/* <div>
              <label htmlFor="id">
                <IoMdPerson /> ID:{" "}
              </label>
              <input type="text" name="id" id="" placeholder="User Id" />
            </div> */}
                <div>
                  <label htmlFor="email">
                    <IoMdPerson /> Email:{" "}
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={data.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="username">
                    <IoMdPerson /> Username:{" "}
                  </label>
                  <input
                    type="text"
                    name="username"
                    id=""
                    placeholder="Username"
                    value={data.username}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="password">
                    <IoMdPerson /> Password:{" "}
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={data.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div>
                <div>
                  <label htmlFor="mobileNo">
                    <IoMdPerson /> Phone:{" "}
                  </label>
                  <input
                    type="Number"
                    name="mobileNo"
                    placeholder="Phone Number"
                    value={data.mobileNo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="designation">
                    <IoMdPerson /> Designation:{" "}
                  </label>
                  <input
                    type="text"
                    name="destination"
                    placeholder="Designation"
                    value={data.destination}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="department">
                    <IoMdPerson /> Department:{" "}
                  </label>
                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={data.department}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div></div>
                <div>
                  <label htmlFor="confirmPassword">
                    <IoMdPerson /> Confirm Password:{" "}
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={data.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
            <div className="shortDesciption_field">
              <label htmlFor="shortDescription">
                <IoMdPerson /> Short desciption:{" "}
              </label>
              <textarea
                name="shortDescription"
                placeholder="Short Description"
                value={data.shortDescription}
                onChange={handleChange}
                required
                style={{ marginLeft: "25px" }}
              />
            </div>

            <div className="addNewMember_btn">
              <button type="submit" disabled={loading}>
                {loading ? "Submitting..." : "Update Profile"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditMember;
