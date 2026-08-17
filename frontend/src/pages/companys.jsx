import Navbar from "../components/Navbar";
import api from "../api/axiosInstances";
import AddCompany from "./addCompany";

import { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import ModifyCompany from "./modifyCompany";


function Company(){

    const [showModal, setShowModal] = useState(false);
    const [modifyModal, setModal] = useState(false);
    const [companies, setCompanies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCompany, setSelectedCompany] = useState(null);

    const recordsPerPage = 5;
    const role = sessionStorage.getItem("role");
    const Superuser = sessionStorage.getItem("superuser");

    useEffect(() => {
        api.get('company/')
        .then(response => {
            setCompanies(response.data)
        }).catch(error => {
            console.log(error);
            
        })
    }, []);

    const lastIndex = currentPage * recordsPerPage;

    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = companies.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(

        companies.length / recordsPerPage

    );

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {

        pageNumbers.push(i);

    }

    const deleteCompany = async (companyName) => {

        const confirmed = window.confirm(
            `Delete ${companyName}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/deleteCompany/${companyName}/`
            );

            const updatedCompanies = companies.filter(
                company => company.companyName !== companyName
            );

            setCompanies(updatedCompanies);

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
                    <h1>Companies</h1>
                    <p>Manage Companies</p>
                </div>
                
                <div className="header-buttons">

                    {role === "admin" && (
                    <button className="primary-btn"
                    onClick={() => {
                        setShowModal(true);
                    }}>
                        + Add company
                    </button>
                )}


                    {showModal && (
                    <AddCompany
                        onClose={() => setShowModal(false)} 
                        companies={companies}
                        setCompanies={setCompanies}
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
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentRecords.map((company) => (
                            <tr key={company.companyName}>
                                <td>{company.companyName}</td>

                                <td>
                                    <button
                                        className="action-btn"
                                        onClick={() => {
                                            setSelectedCompany(company);
                                            setModal(true);
                                        }}
                                    >
                                        ✏️
                                    </button>

                                    {role === 'admin' &&(
                                        <button
                                        className="action-btn"
                                        onClick={() => 
                                            deleteCompany(company.companyName)
                                        }>
                                            Delete
                                        </button>
                                    )}

                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>
                
                {modifyModal && (
                    <ModifyCompany
                    onClose={() => setModal(false)}
                    company={selectedCompany}
                    setCompanies={setCompanies} />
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

export default Company