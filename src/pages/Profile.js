import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Profile() {

  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    email: "",
    role: "USER",
    fullName: "",
    phone: "",
    department: "",
    college: "",
    skills: "",
    bio: "",
    profileImage: ""
  });

  useEffect(() => {

    API.get("/auth/profile")
      .then((res) => {

        setProfile({
          email: res.data.email || "",
          role: res.data.role || "USER",
          fullName: res.data.fullName || "",
          phone: res.data.phone || "",
          department: res.data.department || "",
          college: res.data.college || "",
          skills: res.data.skills || "",
          bio: res.data.bio || "",
          profileImage: res.data.profileImage || ""
        });

      })
      .catch(() => {

        setProfile({
          email: "",
          role: "USER",
          fullName: "",
          phone: "",
          department: "",
          college: "",
          skills: "",
          bio: "",
          profileImage: ""
        });

      });

  }, []);

  const updateProfile = async () => {

    try {

      await API.put("/auth/update-profile", profile);

      alert("Profile Updated Successfully");

      setEditing(false);

    } catch (err) {

      console.log(err);

      alert("Error updating profile");
    }
  };

  return (

    <div style={pageStyle}>

      <Navbar />

      <div style={containerStyle}>

        <div style={cardStyle}>

          <img
            src={
              profile.profileImage ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="Profile"
            style={avatarImageStyle}
          />

          <h2 style={headingStyle}>User Profile</h2>

          <div style={infoBox}>

            <label style={labelStyle}>Profile Image URL</label>

            <input
              type="text"
              value={profile.profileImage}
              readOnly={!editing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  profileImage: e.target.value
                })
              }
              style={inputStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>Full Name</label>

            <input
              type="text"
              value={profile.fullName}
              readOnly={!editing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  fullName: e.target.value
                })
              }
              style={inputStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>Email</label>

            <input
              type="text"
              value={profile.email}
              readOnly
              style={inputStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>Phone</label>

            <input
              type="text"
              value={profile.phone}
              readOnly={!editing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  phone: e.target.value
                })
              }
              style={inputStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>Department</label>

            <input
              type="text"
              value={profile.department}
              readOnly={!editing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  department: e.target.value
                })
              }
              style={inputStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>College</label>

            <input
              type="text"
              value={profile.college}
              readOnly={!editing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  college: e.target.value
                })
              }
              style={inputStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>Skills</label>

            <input
              type="text"
              value={profile.skills}
              readOnly={!editing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  skills: e.target.value
                })
              }
              style={inputStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>Bio</label>

            <textarea
              value={profile.bio}
              readOnly={!editing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  bio: e.target.value
                })
              }
              style={textareaStyle}
            />

          </div>

          <div style={infoBox}>

            <label style={labelStyle}>Role</label>

            <input
              type="text"
              value={profile.role}
              readOnly
              style={inputStyle}
            />

          </div>

          {!editing ? (

            <button
              style={buttonStyle}
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>

          ) : (

            <button
              style={buttonStyle}
              onClick={updateProfile}
            >
              Save Profile
            </button>

          )}

        </div>

      </div>

    </div>
  );
}

/* ================= STYLES ================= */

const pageStyle = {
  minHeight: "100vh",
  background: "#f4f6f9"
};

const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  paddingTop: "40px",
  paddingBottom: "40px"
};

const cardStyle = {
  background: "white",
  width: "500px",
  padding: "35px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
};

const avatarImageStyle = {
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  objectFit: "cover",
  display: "block",
  margin: "0 auto 20px auto",
  border: "4px solid #0d6efd"
};

const headingStyle = {
  textAlign: "center",
  marginBottom: "25px"
};

const infoBox = {
  marginBottom: "18px"
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontWeight: "bold"
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
  boxSizing: "border-box"
};

const textareaStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
  minHeight: "90px",
  resize: "none",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  background: "#0d6efd",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  marginTop: "10px",
  fontWeight: "bold"
};

export default Profile;