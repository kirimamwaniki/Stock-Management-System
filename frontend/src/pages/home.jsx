import "../css/home.css";
import "../css/pageNumber.css"
import { Link } from "react-router-dom";
import AddInventory from "./addInventory";
import InventoryList from "../components/inventoryList";
import api from "../api/axiosInstances";
import profileIcon from "../assets/profile.png";
import Navbar from '../components/Navbar';
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import * as XLSX from "xlsx";
 

function Home() {


    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const role = localStorage.getItem("role");

    const recordsPerPage = 5;

    useEffect(() => {

        const token = localStorage.getItem(
            "access"
        )

        api.get(
        "products/",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        )
        .then(response => {
        setProducts(response.data);
        })
        .catch(error => {
        console.log(error);
        });

    }, []);

    const filteredProducts = products.filter(
    product =>
        product.partNo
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

        const worksheet = XLSX.utils.json_to_sheet(products);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "inventory"
        )

        XLSX.writeFile(
            workbook,
            "inventory.xlsx"
        )
    }



    return(
    <>
    <Navbar />
    <div className="inventory-page">
        
        <div className="page-header">

            <div>
                <h1>Inventory</h1>
                <p>Manage products and stock.</p>
            </div>
            
            <div className="header-buttons">
                <button 
                className="secondary-btn"
                style={{marginRight: "10px"}}
                onClick={exportToExcel}>
                    Export
                </button>

                {role === "admin" && (
                    <Link to="/addInventory" 
                    style={{textDecoration: "none"}}
                    style={{marginRight: "10px"}}
                    className="btn-link">
                    <button className="primary-btn">
                        + Add Inventory
                    </button>
                    </Link>
                )}

                {role === "admin" && (   
                    <Link to="/addShelf" 
                    style={{textDecoration: "none"}}
                    className="btn-link">
                    <button className="secondary-btn">
                        + Add Shelf
                    </button>
                    </Link>
                )}
            </div>

        </div>

        <div className="inventory-card">

            <div className="inventory-top">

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
            
            <InventoryList
                products={filteredProducts}
                setProducts={setProducts}
            />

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

export default Home