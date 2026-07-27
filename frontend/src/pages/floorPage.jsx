import "../css/floorpage.css";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import api from "../api/axiosInstances";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import AddShelf from "./addShelf";

function FloorPage(){
    const[shelves, setShelves] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const { floor_no } = useParams();
    const role = localStorage.getItem("role");
    const recordsPerPage = 5;

    useEffect(() => {
        api.get
        (`floor/${floor_no}`)
        .then((response) => {
                setShelves(response.data.shelves);
            })
            .catch((error) => console.log(error));
    }, []);

    const filteredFloors = shelves.filter(shelf =>
        String(shelf.shelfNo)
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

    const deleteProduct = async (shelfNo) => {

        const confirmed = window.confirm(
            `Delete ${shelfNo}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/deleteShelf/${shelfNo}/`
            );

            setShelves(
                shelves.filter(
                    shelf => shelf.shelfNo !== shelfNo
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
                            <Link 
                            to={`/addShelf/${floor_no}`}>
                            <button 
                            className="primary-btn"
                            >
                                + Add Shelf
                            </button>
                            </Link>
                        )}

                    </div>

                </div> <hr /><br />

                <table className="floor-table">
                    <thead>
                        <tr>
                            <th>Shelf No</th>
                            <th>available parts</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentRecords.map((item) => (
                            <tr key={item.shelfNo}>
                                <td>{item.shelf_ID}</td>
                                <td>{item.parts_count}</td>

                                <td>
                                    <button
                                    className="action-btn"
                                        onClick={() => deleteProduct(item.shelfNo)}
                                    >
                                        🗑️
                                    </button>
                                    <span className="tooltip-text">Delete</span>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        </>
    )
}

export default FloorPage