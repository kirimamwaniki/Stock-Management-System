import "../css/floorpage.css";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import api from "../api/axiosInstances";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import AddBox from "./addBox";

function FloorPage(){
    const [boxes, setBoxes] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);

    const { floor_no } = useParams();
    const role = sessionStorage.getItem("role");
    const recordsPerPage = 5;

    useEffect(() => {
        api.get
        (`floor/${floor_no}`)
        .then((response) => {
                setBoxes(response.data.boxes);
            })
            .catch((error) => console.log(error));
    }, []);

    const filteredBoxes = boxes.filter(box =>
        String(box.boxNo)
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = filteredBoxes.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(
        filteredBoxes.length / recordsPerPage
    );

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    const deleteProduct = async (boxNo) => {

        const confirmed = window.confirm(
            `Delete ${boxNo}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/deleteBox/${boxNo}/`
            );

            setBoxes(
                boxes.filter(
                    box => box.boxNo !== boxNo
                )
            );

            alert("Deleted successfully");

        } catch (error) {

            console.log(error.response?.data);

        }
    };



    return(
        <>
        <Navbar />

        <div className="floor-page">

            <div className="floor-card">
                <div className="floor-top">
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

                    <div className="buttons">
                        {role === "admin" && (
                            <button 
                            className="primary-btn"
                            onClick={() => 
                                setShowModal(true)
                            }
                            >
                                + Add Box
                            </button>
                        )}

                        {showModal && (
                            <AddBox
                            onClose={() => setShowModal(false)}
                            boxUpdates={setBoxes}
                            boxes={boxes} />
                        )}

                    </div>

                </div> <hr /><br />

                <table className="floor-table">
                    <thead>
                        <tr>
                            <th>Box No</th>
                            <th>available parts</th>
                            {role === 'admin' &&(
                            <th>Actions</th>
                            )}
                        </tr>
                    </thead>

                    <tbody>
                        {currentRecords.length > 0 ? (
                            currentRecords.map((item) => (
                                <tr key={item.boxNo}>
                                    <td>{item.box_ID}</td>
                                    <td>{item.parts_count}</td>

                                    {role === 'admin' && (
                                    <td>
                                        <button
                                        className="action-btn"
                                            onClick={() => deleteProduct(item.boxNo)}
                                        >
                                            🗑️
                                        </button>
                                        <span className="tooltip-text">Delete</span>
                                    </td>

                                    )}

                                </tr>))
                            ):(
                                <tr>
                            <td colSpan={role === "admin" ? 8 : 7}>
                                No records found.
                            </td>
                        </tr>
                            )
                        }
                    </tbody>
                </table>
                
                {totalPages > 1 &&(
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
                )}
            </div>
        </div>
        </>
    )
}

export default FloorPage