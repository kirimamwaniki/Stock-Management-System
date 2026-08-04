import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

import api from "../api/axiosInstances";


function PasswordChange({user, onClose}){
    const [username, setUsername] = useState(user?.username || "");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (confirmation != password){
            alert("password mismatch");
            return;
        }


        try{

            await api.put(
                `passChange/${username}/`,
                {
                    password
                }
            )

            alert("password updated");
            onClose();
        } catch (error){
            alert("couldnt update password")
            console.log(error.response?.data)
        }
    };

    return(
        <div className="modal-overlay">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

            <form className="modify-form"  onSubmit={handleSubmit}>

                <div className="password-container">
                    <input type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    } 
                    placeholder="Enter new password"/>

                    <FontAwesomeIcon
                    icon={showPassword ? faEyeSlash : faEye}
                    className="password-icon"
                    onClick={() => setShowPassword(!showPassword)}
                    />  

                </div>

                <div className="password-container">
                    <input type={showPassword ? "text" : "password"}
                    value={confirmation}
                    onChange={(e) =>
                        setConfirmation(e.target.value)
                    } 
                    placeholder="Confirm new password"/>

                    <FontAwesomeIcon
                    icon={showPassword ? faEyeSlash : faEye}
                    className="password-icon"
                    onClick={() => setShowPassword(!showPassword)}
                    />  

                </div>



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