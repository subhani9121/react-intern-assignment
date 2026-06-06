import "../App.css";
import { useState } from "react";

function Profile() {
  const user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("profileImage") ||
      "https://i.pravatar.cc/100"
  );

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setProfileImage(reader.result);
        localStorage.setItem(
          "profileImage",
          reader.result
        );
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="app">
      <div className="mobile-container">
        <div style={{ padding: "20px" }}>
          <h2>Account Settings</h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "70px",
                height: "70px",
              }}
            >
              <img
                src={profileImage}
                alt="profile"
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />

              <label
                htmlFor="profile-upload"
                style={{
                  position: "absolute",
                  bottom: "0",
                  right: "0",
                  width: "22px",
                  height: "22px",
                  background: "#6C25FF",
                  color: "#fff",
                  borderRadius: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                📷
              </label>

              <input
                id="profile-upload"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
            </div>

            <div>
              <h3 style={{ margin: 0 }}>
                {user?.name}
              </h3>

              <p style={{ marginTop: "5px" }}>
                {user?.email}
              </p>
            </div>
          </div>

          <p
            style={{
              marginTop: "20px",
              lineHeight: "1.6",
            }}
          >
            Lorem Ipsum Dolor Sit Amet, Consetetur
            Sadipscing Elitr, Sed Diam Nonumy Eirmod
            Tempor Invidunt Ut Labore Et Dolore Magna
            Aliquyam Erat, Sed Diam.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;