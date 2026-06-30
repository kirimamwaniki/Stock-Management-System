import { useState } from "react";
import api from "../../api/axiosInstances";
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

                alert("Login successful");

                window.location.href= "/Home";


            } catch(error) {
                alert("wrong credencials")
                console.log(error.response?.data);
            }
    };

    return <div className="modify-container">

        <div className="centered-container">

            <form onSubmit={handleSubmit}>
                <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) =>
                    setUsername(e.target.value)
                }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button type="submit">
                    Login
                </button>

            </form>
        </div>
    </div>

}

export default Login