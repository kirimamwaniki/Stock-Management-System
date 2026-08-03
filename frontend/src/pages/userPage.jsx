import Navbar from "../components/Navbar";
import CreateUser from "./createUser";
import api from "../api/axiosInstances";
import EditUser from "./editUser";

import { useState, useEffect, use } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import PasswordChange from "./passwordChange";


function UserPage({onClose}){

    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showModalAdd, setShowModalAdd] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [modal, setModal] = useState(false);


    const recordsPerPage = 5;
    const role = sessionStorage.getItem("role");
    const Superuser = sessionStorage.getItem("superuser");

    useEffect(() => {

        api.get("users/")
            .then((response) => {
                setUsers(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    const filteredUsers = users.filter(user =>
        String(user.username)
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = filteredUsers.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(
        filteredUsers.length / recordsPerPage
    );

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    const deleteUser = async (username) => {

        const confirmed = window.confirm(
            `Delete ${username}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `deleteUser/${username}/`
            );

            const updatedUsers = users.filter(
                user => user.username !== username
            );

            setUsers(updatedUsers);
            alert("Deleted successfully");

        } catch (error) {

            console.log(error.response?.data);

        }
    };


    return(
        <>
        <Navbar />
        <div className="inventory-page">
            <div className="page-header">

                <div>
                    <h1>Users</h1>
                    <p>Manage Users</p>
                </div>
                
                <div className="header-buttons">

                    {role === "admin" && (
                        <button className="primary-btn"
                        onClick={() => {
                            setShowModalAdd(true);
                        }}>
                            + Create User
                        </button>
                    )}

                    {showModalAdd && (
                    <CreateUser
                        onClose={() => setShowModalAdd(false)} 
                        users={users}
                        setUsers={setUsers}
                    />
                    )}

                </div>

            </div>
            
            <div className="comp-card">
                <div className="comp-top">
                    <div className="search-box">
                        <FontAwesomeIcon icon={faMagnifyingGlass} 
                        className="img"/>

                        <input 
                        type="text" 
                        placeholder="Search product.. " 
                        value={searchTerm}
                        onChange={ (e) => 
                            setSearchTerm(e.target.value)
                        }
                        />
                    </div>

                </div>

                <table className="comp-table">
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Staff</th>
                            <th>Superuser</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {currentRecords.map(user => (

                            <tr key={user.id}>
                                <td>{user.username}</td>
                                <td>{user.role}</td>
                                <td>{user.is_staff ? "Yes" : "No"}</td>
                                <td>{user.is_superuser ? "Yes" : "No"}</td>
                                <td>
                                    <button
                                        className="action-btn"
                                        onClick={() => {
                                            setSelectedUser(user);
                                            setShowModal(true);
                                        }}
                                    >
                                        ✏️
                                    </button>

                                    {Superuser === 'true' &&(
                                        <button
                                        className="action-btn"
                                        onClick={() => 
                                            deleteUser(user.username)
                                        }>
                                            Delete
                                        </button>
                                    )}

                                    {Superuser === 'true' &&(
                                        <button
                                        className="action-btn"
                                        onClick={() => {
                                            setSelectedUser(user)
                                            setModal(true)
                                        }}>
                                            Edit password
                                        </button>
                                    )}
                                </td>
                            </tr>

                        ))}

                    </tbody>
                </table>
                
                {modal && selectedUser &&(
                    <PasswordChange
                    onClose={() => setModal(false)}
                    user={selectedUser} />
                )}
                {showModal && selectedUser && (
                <EditUser
                    user={selectedUser}
                    onClose={() => setShowModal(false)}
                    setUsers={setUsers}
                />
            )}

                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                        className="previous"
                    >
                        Previous
                    </button>

                    {pageNumbers.map((page) => (
                        <button
                            key={page}
                            className={currentPage === page ? "active" : ""}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                    className="next"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>
                </div>

            </div>
        </div>
        </>
    )
}

export default UserPage