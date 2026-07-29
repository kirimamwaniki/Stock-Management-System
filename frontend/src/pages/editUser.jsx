import { useState, useEffect } from "react";
import api from "../api/axiosInstances";

function EditUser({
    user,
    onClose,
    setUsers
}) {
    console.log(user);
    const [username, setUsername] = useState(user?.username || "");
    const [role, setRole] = useState(user?.role || "staff");

    useEffect(() => {
        if (user) {
            setUsername(user.username);
            setRole(user.role);
        }
    }, [user]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(
                `users/${user.id}/`,
                {
                    username,
                    role
                }
            );

            const updated = await api.get("users/");

            setUsers(updated.data);

            onClose();

        } catch (error) {

            console.log(error.response?.data);

        }

    };

    return(
        <div className="modal-overlay">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>
            
            <form className="modify-form" onSubmit={handleSubmit}>

                <input
                placeholder="edit username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
            >
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
            </select>

            <button
            className="submit-btn"
            type="submit">
                Save Changes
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

export default EditUser