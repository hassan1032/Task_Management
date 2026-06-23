import React, { useState, useEffect, useRef } from "react";
import "../ViewTeamMembers/ViewTeamMembers.css";
import "../ViewAllTasks/ViewAllTasks.css";
import "../Navbar/Navbar.css";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoMdArrowRoundForward } from "react-icons/io";

import { CiSearch } from "react-icons/ci";
import ViewTeamMemberCard from "../ViewTeamMemberCard/ViewTeamMemberCard";
import ViewTeamAdminCard from "../ViewTeamAdminCard/ViewTeamAdminCard";
import axios from "axios";
import { toast } from "react-toastify";
import BASEURL from "../../routes/Api";
import EditAdmin from "../EditAdmin/EditAdmin";
import { debounce } from "lodash";

const ViewAllAdmins = () => {
  const [teamAdmins, setTeamAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [refreshData, setRefreshData] = useState(false); // State to trigger re-fetching
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [query, setQuery] = useState("");
  const [filteredAdmins, setFilteredAdmins] = useState([]);

  // Pagination

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const indexOfLastItem = rowsPerPage * currentPage;
  const indexOfFirstItem = indexOfLastItem - rowsPerPage;
  const currentAdmins = teamAdmins?.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(teamAdmins?.length / rowsPerPage);

  // console.log("count", totalPages);
  // console.log("count", teamAdmins?.length);
  // console.log("currentAdmins", currentAdmins);

  // const totalPages = Math.ceil(teamAdmins)

  useEffect(() => {
    setFilteredAdmins(currentAdmins);
  }, [teamAdmins, currentPage, rowsPerPage]);

  const debouncedSearchRef = useRef(
    debounce((query, teamAdmins, currentAdmins) => {
      if (query.trim() === "") {
        setFilteredAdmins(currentAdmins);
      } else {
        const results = teamAdmins.filter(
          (item) =>
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            item.mobileNo.includes(query)
        );
        setFilteredAdmins(results);
      }
    }, 500)
  );

  useEffect(() => {
    return () => {
      debouncedSearchRef.current.cancel();
    };
  }, []);

  const handleSearchChange = (event) => {
    const query = event.target.value;
    setQuery(query);
    debouncedSearchRef.current(query, teamAdmins, currentAdmins);
  };

  const handleEditAdmin = (admin) => {
    setSelectedAdmin(admin);
    setIsOpen(true);
  };
  // Delete Admin
  const handleDelete = async (e, _id) => {
    e.preventDefault();
    const confirmDelete = window.confirm(
      "Are you sure you want to delete Admin"
    );
    if (confirmDelete) {
      console.log("id", _id);

      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("User is not Authenticated ");
        return;
      }
      console.log("token", token);
      try {
        const response = await axios.delete(
          `${BASEURL}delete/admin/auth`,

          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            data: { adminIdId: _id },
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
        console.error("Failed to Delete Admin", error);
      }
    } else {
      return;
    }
  };

  // Fetch all Admin api

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          toast.error("User not authenticated");
          return;
        }

        const response = await axios.get(`${BASEURL}get/all/admin/auth`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(response.data.data);
        setTeamAdmins(response.data.data);
        // setFilteredAdmins(response?.data?.data);
        // setFilteredAdmins(currentAdmins);
        setLoading(false);
        console.log(response.data.message);
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "Failed to featch Team Members"
        );
        setLoading(false);
        console.log("Error fetching team Members", error);
      }
    };

    fetchTeamMembers();
  }, [refreshData]);

  if (loading) {
    return (
      <h3
        style={{
          color: "white",
          textAlign: "center",
        }}
      >
        Loading Team Admins...
      </h3>
    );
  }
  // const teamMembers = [
  //   {
  //     id: 1,
  //     name: "Vikas Verma",
  //     employeeId: "2346799",
  //     role: "Sales",
  //     contactNumber: "+91 34589326934",
  //     email: "vikasverma4851@gmail.com",
  //     cardHeading: "Lorem ipsum dolor sit amet consectetur.",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium repudiandae officiis accusamus nostrum est maxime nesciunt fuga quis voluptatibus sapiente!",
  //   },
  //   {
  //     id: 2,
  //     name: "Anjali Sharma",
  //     employeeId: "4561237",
  //     role: "Developer",
  //     contactNumber: "+91 7894561230",
  //     email: "anjali.sharma@example.com",
  //     cardHeading: "Software development and innovation.",
  //     description:
  //       "Experienced in building scalable web applications with a strong focus on performance and usability.",
  //   },
  //   {
  //     id: 3,
  //     name: "Rahul Singh",
  //     employeeId: "7890456",
  //     role: "Marketing",
  //     contactNumber: "+91 9876543210",
  //     email: "rahul.singh@example.com",
  //     cardHeading: "Expert in digital marketing strategies.",
  //     description:
  //       "Specializes in SEO, SEM, and social media marketing to drive business growth.",
  //   },
  //   {
  //     id: 4,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  //   {
  //     id: 5,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  //   {
  //     id: 6,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  //   {
  //     id: 7,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  //   {
  //     id: 8,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  //   {
  //     id: 9,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  //   {
  //     id: 10,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  //   {
  //     id: 11,
  //     name: "Priya Jain",
  //     employeeId: "3216548",
  //     role: "Designer",
  //     contactNumber: "+91 8523697410",
  //     email: "priya.jain@example.com",
  //     cardHeading: "Creative designs that stand out.",
  //     description:
  //       "Passionate about creating visually appealing and user-friendly designs.",
  //   },
  // ];

  const handleScrollBack = () => {
    scrollContainerRef.current.scrollBy({
      top: -200,
      behavior: "smooth",
    });
  };

  const handleScrollForward = () => {
    scrollContainerRef.current.scrollBy({
      top: 200,
      behavior: "smooth",
    });
  };

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handleAdminUpdate = (updatedAdmin) => {
    setTeamAdmins((prevAdmins) =>
      prevAdmins.map((admin) =>
        admin._id === updatedAdmin._id ? updatedAdmin : admin
      )
    );
  };

  return (
    <>
      {isOpen && (
        <EditAdmin
          setIsOpen={setIsOpen}
          onAdminUpdate={handleAdminUpdate}
          selectedAdmin={selectedAdmin}
        />
      )}
      <div className="view_team_member_div">
        <div className="team_member_search_heading">
          <h3>View Team Admins</h3>
          <div className="team-search-container">
            <input
              id="team-search-field"
              type="text"
              placeholder="Search by Name or Mobile no "
              style={{ width: "300px" }}
              value={query}
              onChange={handleSearchChange}
            />

            <span className="team-search-icon">
              <CiSearch />
            </span>
          </div>
        </div>
        {/* <div className="view_team_member_nav">
          <div>Lorem, ipsum.</div>
          <div>Lorem, ipsum.</div>
          <div>Lorem, ipsum.</div>
          <div>Lorem, ipsum.</div>
          <div>Lorem, ipsum.</div>
          <div>Lorem, ipsum.</div>
          <div>Lorem, ipsum.</div>
          <div>Lorem, ipsum.</div>
        </div> */}
        <div className="card_component_div">
          {filteredAdmins.map((member, index) => (
            <ViewTeamAdminCard
              admin={member}
              key={index}
              _id={member._id}
              userId={member.userId}
              name={member.name}
              email={member.email}
              description={member.description}
              profilePicture={member.profilePicture}
              mobileNo={member.mobileNo}
              department={member.department}
              handleDelete={handleDelete}
              handleEditAdmin={handleEditAdmin}
            />
          ))}
        </div>
      </div>
      <div className="page_navigator" style={{ margin: "5px 25px" }}>
        <div>
          <p style={{ color: "white" }}>
            {indexOfFirstItem + 1}-{indexOfLastItem} of {teamAdmins.length}
          </p>
        </div>
        <div className="change_page_div">
          <div className="row_per_page_div">
            <p>Admins per page: </p>
            <p>{rowsPerPage}</p>
          </div>
          <div>
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className={
                currentPage === 1
                  ? "disabled_button_pagination"
                  : "back_forward_icons"
              }
            >
              <IoMdArrowRoundBack />
            </button>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className={
                currentPage === totalPages
                  ? "disabled_button_pagination"
                  : "back_forward_icons"
              }
            >
              <IoMdArrowRoundForward />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewAllAdmins;
