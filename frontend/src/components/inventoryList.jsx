import "../css/table.css";
import { Link } from "react-router-dom";
import Shelfdropdown from "./shelfDropdown";
import axios from "axios";
import { useState } from "react";
import AddCase from "../pages/addCase";
import api from "../api/axiosInstances";



function InventoryList ({products, setProducts}) {

    const [filteredProducts, setFilteredProducts] = useState([]);

    const role = localStorage.getItem("role");

    const handleShelfChange = (e) => {
        const selectedShelf = e.target.value;

        setFilteredProducts(
                products.filter(
                    product => product.shelfNo === selectedShelf
                )
            );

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

    return <>

        <table className="inventory-table" >
            
            <thead>
                <tr > 
                    <th >Part No</th>

                    <th >
                        <select
                        className="Shelf-filter"
                        value={products.shelfNo}
                        onChange={handleShelfChange}>
                            <option value="">SHELF NO</option>
                            <Shelfdropdown />
                        </select>
                    </th> 

                    <th>Description</th>

                    <th>brand</th>

                    <th >Date Received</th>
                    
                    <th >Quantity</th>
                    
                    <th >Floor</th>
                    
                    {role === "admin" && (
                    <th> actions</th>
                    )}
                </tr>
            </thead>

            <tbody>
                {(filteredProducts.length ? filteredProducts : products).map((product) => (
                    <tr key={product.partNo}>
                        <td>{product.partNo}</td>
                        <td>{product.shelfNo}</td>
                        <td>{product.description}</td>
                        <td>{product.brand}</td>
                        <td>{product.dateReceived}</td>
                        <td>{product.quantity}</td>
                        <td>{product.floor}</td>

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
    </>
}

export default InventoryList