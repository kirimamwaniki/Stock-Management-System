import "../css/compartments.css";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import api from "../api/axiosInstances";
import { Link } from "react-router-dom";
import AddFloor from "./addFloor";

function Compartments(){
    const [Floors, setFloors] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);

    const role = sessionStorage.getItem("role");
    const recordsPerPage = 5;
    
    useEffect (() => {
        api.get(
            "floor/"
        ).then(response => {
            setFloors(response.data);
        }).catch(error => {
            console.log(error);
        });

    }, []);

    const filteredFloors = Floors.filter(product =>
        String(product.floor_no)
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = filteredFloors.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(
        filteredFloors.length / recordsPerPage
    );

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }


    return (
        <>
        <Navbar />

        <div className="comp-page"> 
            <div className="page-header">

                <div>
                    <h1>Floors</h1>
                    <p>Manage Floors and their shelves</p>
                </div>

                <div className="buttons">
                    {role === "admin" && (
                        <button 
                        className="primary-btn"
                        onClick={() =>
                            setShowModal(true)
                        }>
                            + Add Floor
                        </button>
                    )}

                    {showModal &&(
                        <AddFloor 
                        onClose={() => setShowModal(false)}
                        Floors={Floors}
                        setFloors={setFloors} />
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
                <hr /><br />

                <table className="comp-table">
                    <thead>
                        <tr>
                            <th>Location ID</th>
                            <th>Floor No</th>
                            <th>No of Boxes</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentRecords.map((item) => (
                            <tr key={item.floor_no}>
                                <td>{item.location_ID}</td>
                                <td>Floor {item.floor_no}</td>
                                <td>{item.boxes_count}</td>
                                <td>
                                    <Link
                                    to={`/floor/${item.floor_no}`}>
                                    <button
                                    className="action-btn">
                                        View</button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                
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

export default Compartments