import "../App.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please register first");
      return;
    }

    if (email === user.email && password === user.password) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      alert("Login Successful!");

      navigate("/profile");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="app">
      <div className="mobile-container">
        <div className="login-page">
          <h1 className="login-title">
            Signin to your
            <br />
            PopX account
          </h1>

          <p className="login-text">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
  className="login-submit"
  disabled={!email || !password}
  onClick={handleLogin}
>
  Login
</button>
        </div>
      </div>
    </div>
  );
}

export default Login;