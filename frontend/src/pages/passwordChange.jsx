import { useState } from "react";

import api from "../api/axiosInstances";


function PasswordChange({user, onClose}){
    const [username, setUsername] = useState(user?.username || "");
    const [password, setPassword] = useState("");
    const handleSubmit = async (e) => {

        e.preventDefault();

        try{

            await api.put(
                `passChange/${username}/`,
                {
                    password
                }
            )

            alert("password updated")
        } catch (error){
            console.log(error.response?.data)
        }
    };

    return(
        <div className="modal-overlay">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

            <form className="modify-form"  onSubmit={handleSubmit}>

                <input type="text"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                } 
                placeholder="Enter new password"/>

                <button type="submit">
                    Submit
                </button>
                <button
                onClick={onClose}>

                    Cancel
                </button>
            </form>
        </div>
    )
}

export default PasswordChange