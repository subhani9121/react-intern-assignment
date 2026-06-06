import "../App.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("Yes");

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert("Please fill all required fields");
      return;
    }

    const userData = {
      name,
      phone,
      email,
      password,
      company,
      agency,
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert("Registration Successful!");

    navigate("/login");
  };

  return (
    <div className="app">
      <div className="mobile-container">
        <div style={{ padding: "25px" }}>
          <h1 className="register-title">
            Create your
            <br />
            PopX account
          </h1>

          <div className="input-group">
            <label>Full Name*</label>
            <input
              type="text"
              placeholder=""
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Phone number*</label>
            <input
              type="text"
              placeholder=""
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Email address*</label>
            <input
              type="email"
              placeholder=""
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password*</label>
            <input
              type="password"
              placeholder=""
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Company name</label>
            <input
              type="text"
              placeholder=""
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="agency-section">
            <p>
              Are you an Agency?<span style={{ color: "red" }}>*</span>
            </p>

            <label style={{ marginRight: "20px" }}>
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={agency === "Yes"}
                onChange={(e) => setAgency(e.target.value)}
              />
              {" "}Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
                value="No"
                checked={agency === "No"}
                onChange={(e) => setAgency(e.target.value)}
              />
              {" "}No
            </label>
          </div>

         <button
  className="create-account-btn"
  disabled={!name || !email || !password}
  onClick={handleRegister}
>
  Create Account
</button>
        </div>
      </div>
    </div>
  );
}

export default Register;