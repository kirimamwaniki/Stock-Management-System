import "../css/caseNumbers.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faL, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import * as XLSX from "xlsx";

import Navbar from '../components/Navbar';
import api from "../api/axiosInstances";
import AddCase from "./addCase";


function CaseNo (){

    const [Case, setCases] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);

    const role = localStorage.getItem("role");

    const recordsPerPage = 5;

    useEffect(() => {

        api.get(
        "case/"
        )
        .then(response => {
        setCases(response.data);
        })
        .catch(error => {
        console.log(error);
        });

    }, []);

    const filteredProducts = Case.filter(product =>
        String(product.partNo)
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = filteredProducts.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(
        filteredProducts.length / recordsPerPage
    );

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }



    const exportToExcel = () => {
    
        const worksheet = XLSX.utils.json_to_sheet(Case);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "case files"
        )

        XLSX.writeFile(
            workbook,
            "caseFiles.xlsx"
        )
    };

    const deleteProduct = async (caseNo) => {

        const confirmed = window.confirm(
            `Delete ${caseNo}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/Delete/${caseNo}/`
            );

            setCases(
                Case.filter(
                    product => product.caseNo !== caseNo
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
    <div className="case-page">

        <div className="case-header">

            <div>
                <h1>Case Numbers</h1>
                <p>Manage case numbers for parts.</p>
            </div>

            <div className="case-buttons">
                <button 
                className="secondary-btn"
                style={{marginRight: "10px"}}
                onClick={exportToExcel}>
                    Export
                </button> 

                {role === "admin" && (
                <button 
                className="primary-btn"
                style={{marginRight: "10px"}}
                onClick={ () => 
                    setShowModal(true)
                }> 
                        + Add Case
                </button>
                )}

                {showModal && (
                    <AddCase 
                    onClose={() => setShowModal(false)}
                    Cases={Case}
                    setCases={setCases}
                    />
                )}
            </div>
        </div>
        
        <div className="case-card">
            <div className="case-top">

                <div className="search-box">
                    <FontAwesomeIcon icon={faMagnifyingGlass} 
                    className="img"/>

                    <input 
                    type="text" 
                    placeholder="Search product.. " 
                    className="search-input"
                    value={searchTerm}
                    onChange={ (e) => 
                        setSearchTerm(e.target.value)
                    }
                    />

                </div>

            </div>

            <table className="Case-table" >
                
                <thead>
                    <tr >
                        <th >Case No</th>

                        <th>Part No</th>

                        <th >Date supplied</th>
                        
                        <th >Quantity</th>
                        
                        {role === "admin" && (
                        <th> actions</th>
                        )}
                    </tr>
                </thead>

                <tbody>
                    {currentRecords.map((item) => (
                        <tr key={item.caseNo}>
                            <td>{item.caseNo}</td>
                            <td>{item.partNo}</td>
                            <td>{item.dateSupplied}</td>
                            <td>{item.quantity}</td>

                            {role === "admin" && (
                            <td>
                                <div
                                style={{ marginRight: "10px" }}
                                className="tooltip-container">
                                    <button
                                    className="action-btn"
                                        onClick={() => deleteProduct(item.caseNo)}
                                    >
                                        🗑️
                                    </button>
                                    <span className="tooltip-text">Delete</span>
                                </div>

                            </td>
                            )}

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
                    &lt;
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
                    &gt;
                </button>
            </div>

        </div>
    </div>
    </>)
}

export default CaseNo