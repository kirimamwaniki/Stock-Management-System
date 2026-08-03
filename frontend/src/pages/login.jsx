import "../css/login.css"

import { useState } from "react";
import api from "../api/axiosInstances";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

import logo from "../assets/symphony.jpeg"

function Login (){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    
    const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        console.log("Logging in...");

        const response = await api.post("token/", {
            username,
            password
        });

        console.log("Login response:", response.data);

        sessionStorage.setItem("access", response.data.access);
        sessionStorage.setItem("refresh", response.data.refresh);

        console.log("Fetching user...");

        const userResponse = await api.get("user/");

        console.log("User response:", userResponse.data);

        sessionStorage.setItem("role", userResponse.data.role);

        sessionStorage.setItem("superuser", userResponse.data.Superuser);

        alert("Login successful");

        window.location.href = "/Home";

    } catch (error) {
        alert("wrong password or credentials");
        console.log("ERROR:");
        console.log(error.response);
        console.log(error.response?.data);

    }
};

    return(
        <div className="login-page">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

                <form onSubmit={handleSubmit} className="login-card">
                    <img src={logo} alt="symphony logo" 
                    className="logo"/>

                    <input type="text" 
                    placeholder="Username" 
                    value={username}
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }/>

                    <div className="password-container">
                        <input type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        } />

                        <FontAwesomeIcon
                        icon={showPassword ? faEyeSlash : faEye}
                        className="password-icon"
                        onClick={() => setShowPassword(!showPassword)}
                        />  
                    </div>

                    <button
                        type="submit"
                        onClick={() => console.log("Button clicked")}
                    >
                        LOGIN
                    </button>
                </form>

        </div>
    )

}
  
export default Login