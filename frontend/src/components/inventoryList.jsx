import "../css/inventoryList.css"
import { Link } from "react-router-dom"
import Shelfdropdown from "./shelfDropdown"
import axios from "axios"
import { useState } from "react"
import AddCase from "../pages/addCase"



function InventoryList ({products, setProducts}) {

    const [filteredProducts, setFilteredProducts] = useState([]);

    const handleShelfChange = (e) => {
        const selectedShelf = e.target.value;

        setFilteredProducts(
                products.filter(
                    product => product.shelfNo === selectedShelf
                )
            );

    };

   /* const handleFloorChange = (e) => {
        const selectedfloor = e.target.value;

        setFilteredProducts(
                products.filter(
                    product => product.floor === selectedfloor
                )
            );

    }; */

    const deleteProduct = async (partNo) => {

        const confirmed = window.confirm(
            `Delete ${partNo}?`
        );

        if (!confirmed) return;

        try {

            await axios.delete(
                `http://127.0.0.1:8000/api/delete/${partNo}/`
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

    return <div className="inventory-page">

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

                    <th >Date Received</th>
                    
                    <th >Quantity</th>
                    
                    <th >Floor</th>
                    
                    <th> actions</th>
                </tr>
            </thead>

            <tbody>
                {(filteredProducts.length ? filteredProducts : products).map((product) => (
                    <tr key={product.partNo}>
                        <td>{product.partNo}</td>
                        <td>{product.shelfNo}</td>
                        <td>{product.dateReceived}</td>
                        <td>{product.quantity}</td>
                        <td>{product.floor}</td>
                        <td>
                            <div className="tooltip-container">
                                <button style={{ marginRight: "10px" }}>
                                    <Link 
                                    to="/modify" 
                                    state={{product}}
                                    style={{textDecoration: "none"}}
                                    >
                                        ✏️</Link>
                                </button>
                                <span className="tooltip-text">Modify</span>
                            </div>
                            
                            <div class style={{ marginRight: "10px" }}Name="tooltip-container">
                                <button
                                    onClick={() => deleteProduct(product.partNo)}
                                >
                                    🗑️
                                </button>
                                <span className="tooltip-text">Delete</span>
                            </div>

                            <div className="tooltip-container">
                                <button>
                                    <Link to="/addCase">
                                        Case
                                    </Link>
                                </button>
                                <span className="tooltip-text">Delete</span>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
}

export default InventoryList