import "../css/login.css"
import "../css/container.css";
import { useState } from "react";
import api from "../api/axiosInstances";
import axios from "axios";
import logo from "../assets/symphony.jpeg"

function Login (){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    
    const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        console.log("Logging in...");

        const response = await api.post("token/", {
            username,
            password
        });

        console.log("Login response:", response.data);

        localStorage.setItem("access", response.data.access);
        localStorage.setItem("refresh", response.data.refresh);

        console.log("Fetching user...");

        const userResponse = await api.get("user/");

        console.log("User response:", userResponse.data);

        localStorage.setItem("role", userResponse.data.role);

        alert("Login successful");

        window.location.href = "/Home";

    } catch (error) {

        e.preventDefault();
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

                    <input type="password" 
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    } />

                    <button type="submit">
                        LOGIN
                    </button>
                </form>

        </div>
    )

}
  
export default Login