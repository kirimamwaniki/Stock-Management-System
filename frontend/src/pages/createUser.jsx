import Navbar from "../components/Navbar";
import api from "../api/axiosInstances";

import { useState } from "react";

function CreateUser({onClose, users, setUsers}){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault()

        try{
            await api.post(
            "users/create/",
            {
                username,
                password,
                role
            }
        );

        alert("added user");
        console.log(Response.data)
        const updated = await api.get("users/");
        setUsers(updated.data)

        } catch(error){
            console.log(error);
        }
    }

    return(

        <div className="form-page">
            
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

            <form onSubmit={handleSubmit} className="official-form">
                <h4>Create User</h4>

                <input type="text"
                value={username}
                onChange={(e) => 
                    setUsername(e.target.value)
                
                }
                placeholder="Enter Username"/>

                <input type="password"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
                placeholder="enter Password" />

                <select
                value={role}
                onChange={(e) =>
                    setRole(e.target.value)
                } >
                    <option value="">Select Role</option>
                    <option value="staff">Staff</option>
                    <option value="admin"
                    >Admin</option>
                </select>

                <button
                type="submit"
                className="submit-btn">
                    Create user
                </button>

                <button
                type="button"
                onClick={onClose}
                >
                    Cancel
                </button>
            </form>
        </div>

    )
}

export default CreateUser