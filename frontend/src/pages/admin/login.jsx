import { useState } from "react";
import api from "../../api/axiosInstances";
import "../../css/container.css";
import "../../css/login.css"
import axios from "axios";
function Login (){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

            try{

                const response = await api.post(
                    "token/",
                    {
                        username,
                        password
                    }
                )

                localStorage.setItem(
                    "access",
                    response.data.access
                );

                localStorage.setItem(
                    "refresh",
                    response.data.refresh
                );

                const userResponse = await api.get("user/")
                localStorage.setItem("role", userResponse.data.role);
                       
                alert("Login successful");

                window.location.href= "/Home";


            } catch(error) {
                alert("wrong credencials")
                console.log(error.response?.data);
            }
    };

    return(
        <div className="login-page">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

                <form onSubmit={handleSubmit} className="login-card">
                    <h4>WELCOME</h4>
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