import "../css/caseNumbers.css";
import { useEffect, useState } from "react";
import api from "../api/axiosInstances";
import { Link } from "react-router-dom";
import Navbar from '../components/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import * as XLSX from "xlsx";


function CaseNo (){

    const [Case, setCases] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const role = localStorage.getItem("access");

    const recordsPerPage = 5;

    useEffect(() => {

        api.get(
        "http://127.0.0.1:8000/api/case/"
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

    const deleteProduct = async (partNo) => {

        const confirmed = window.confirm(
            `Delete ${partNo}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/delete/${partNo}/`
            );

            setProducts(
                products.filter(
                    product => product.partNo !== partNo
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
                <Link to="/AddCase"
                className="btn-link">
                <button 
                className="primary-btn"
                style={{marginRight: "10px"}}> 
                        Add Case
                    
                </button> </Link>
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
                        <th >Part No</th>

                        <th >Date supplied</th>
                        
                        <th >Quantity</th>

                        <th>Case No</th>
                        
                        {role === "admin" && (
                        <th> actions</th>
                        )}
                    </tr>
                </thead>

                <tbody>
                    {Case.map((Case) => (
                        <tr key={Case.partNo}>
                            <td>{Case.partNo}</td>
                            <td>{Case.dateSupplied}</td>
                            <td>{Case.quantity}</td>
                            <td>{Case.caseNo}</td>

                            {role === "admin" && (
                            <td>
                                <div className="tooltip-container">
                                    <Link 
                                        to="/modify" 
                                        state={{product}}
                                        style={{textDecoration: "none"}}
                                        >
                                        <button 
                                        className="action-btn"
                                        style={{ marginRight: "10px" }}>
                                                ✏️
                                        </button>
                                    </Link>
                                    <span className="tooltip-text">Modify</span>
                                </div> 
                                
                                <div
                                style={{ marginRight: "10px" }}
                                className="tooltip-container">
                                    <button
                                    className="action-btn"
                                        onClick={() => deleteProduct(product.partNo)}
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
    </>)
}

export default CaseNo