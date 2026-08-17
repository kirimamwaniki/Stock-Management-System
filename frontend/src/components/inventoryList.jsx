import "../css/table.css";
import { Link } from "react-router-dom";
import Boxdropdown from "./boxDropdown";
import { useState, useEffect } from "react";
import api from "../api/axiosInstances";

function InventoryList({ products, setProducts, setShowModal,
    setSelectedProduct }) {

    const [filteredProducts, setFilteredProducts] = useState(products);
    const [selectedBox, setSelectedBox] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [boxes, setBoxes] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [company, setSelectedCompany] = useState("");

    const role = sessionStorage.getItem("role");
    
    useEffect( () => {
        api.get('company/')
        .then(response => {
            setCompanies(response.data)
        }).catch(error => {
            console.log(error);
            
        })
    }, []);

    useEffect(() => {
        api.get(
            "box/"
        ).then(response =>{
            setBoxes(response.data);
        }).catch(error => {
            console.log(error);
        })
    }, []);

    useEffect(() => {
        setFilteredProducts(products);
    }, [products]);

    const recordsPerPage = 10;

    const displayedProducts = filteredProducts;

    const totalPages = Math.ceil(
        displayedProducts.length / recordsPerPage
    );

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = displayedProducts.slice(
        firstIndex,
        lastIndex
    );

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    const handleBoxChange = (e) => {

        const box = e.target.value;

        setSelectedBox(box);
        setCurrentPage(1);

        if (box === "") {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(
                products.filter(
                    product => product.boxNo === box
                )
            );
        }
    };

    const filterCompany = (e) => {
        const company = e.target.value;

        setSelectedCompany(company);
        setCurrentPage(1);
        if(company === ""){
            setFilteredProducts(products);
        }else{
            setFilteredProducts(
                products.filter(
                    product => product.company === company
                )
            )
        }
    }

    const deleteProduct = async (partNo) => {

        const confirmed = window.confirm(
            `Delete ${partNo}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/delete/${partNo}/`
            );

            const updatedProducts = products.filter(
                product => product.partNo !== partNo
            );

            setProducts(updatedProducts);
            setFilteredProducts(updatedProducts);

            alert("Deleted successfully");

        } catch (error) {

            console.log(error.response?.data);

        }
    };

    return (
        <>
        <div className="filter">
            <label htmlFor="company">filter company: </label>
            <select 
            className="company"
            value={company}
            onChange={filterCompany}>
                <option
                value="">Select Company</option>
                {companies.map((company) => (

                    <option
                    key={company.companyName}
                    value={company.companyName}>
                        {company.companyName}
                    </option>
                ))}

            </select> 
            
            <label htmlFor="box"> Select Box no: </label>
            <select
                value={selectedBox}
                onChange={handleBoxChange}
            >
                <option value="">
                    Box No
                </option>

                {boxes.map((box) => (
                    <option
                    key={box.boxNo}
                    value={box.boxNo}>
                        {box.box_ID}
                    </option>
                ))}
            </select>

        </div>

        <table className="inventory-table">

            <thead>
                <tr>
                    <th>Airway bill</th>
                    <th>Part No</th>

                    <th>Box No</th>

                    <th>Description</th>
                    <th>Brand</th>
                    <th>Date Received</th>
                    <th>Quantity</th>
                    <th>Floor</th>

                    {role === "admin" && (
                        <th>Actions</th>
                    )}
                </tr>
            </thead>

            <tbody>

                {currentRecords.length > 0 ? (

                    currentRecords.map((product) => (

                        <tr key={product.partNo}>
                            <td>{product.airway}</td>
                            <td>{product.partNo}</td>
                            <td>{product.box_ID}</td>
                            <td>{product.description}</td>
                            <td>{product.brand}</td>
                            <td>{product.dateReceived}</td>
                            <td>{product.quantity}</td>
                            <td>{product.floor}</td>

                            {role === "admin" && (
                                <td>

                                    <div className="tooltip-container">

                                        <button
                                            className="action-btn"
                                            onClick={() => {
                                                setSelectedProduct(product);
                                                setShowModal(true);
                                            }}
                                        >
                                            ✏️
                                        </button>

                                        <span className="tooltip-text">
                                            Modify
                                        </span>

                                    </div>

                                    <div
                                        className="tooltip-container"
                                        style={{ marginRight: "10px" }}
                                    >

                                        <button
                                            className="action-btn"
                                            onClick={() => deleteProduct(product.partNo)}
                                        >
                                            🗑️
                                        </button>

                                        <span className="tooltip-text">
                                            Delete
                                        </span>

                                    </div>

                                </td>
                            )}

                        </tr>

                    ))

                ) : (

                    <tr>
                        <td colSpan={role === "admin" ? 8 : 7}>
                            No records found.
                        </td>
                    </tr>

                )}

            </tbody>

        </table>

        {totalPages > 1 && (

            <div className="pagination">

                <button
                    className="previous"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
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

        </>
    );
}

export default InventoryList;