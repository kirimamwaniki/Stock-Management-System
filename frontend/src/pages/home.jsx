import "../css/home.css";
import "../css/pageNumber.css";

import profileIcon from "../assets/profile.png";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import * as XLSX from "xlsx";

import Navbar from '../components/Navbar';
import AddInventory from "./addInventory";
import InventoryList from "../components/inventoryList";
import Modification from "./modifyPart";
import api from "../api/axiosInstances";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
 

function Home() {


    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModalAdd, setShowModalAdd] = useState(false);


    const role = localStorage.getItem("role");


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
                    <button className="primary-btn"
                    onClick={() => {
                        setShowModalAdd(true);
                    }}>
                        + Add Inventory
                    </button>
                )}

                {showModalAdd && (
                <AddInventory
                    onClose={() => setShowModalAdd(false)} 
                />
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
                setShowModal={setShowModal}
                setSelectedProduct={setSelectedProduct} 
            />

            {showModal && (
            <Modification
                product={selectedProduct}
                onClose={() => setShowModal(false)}
                setProducts={setProducts}
            />
            )}

        </div>

    </div>
    </>) 
}

export default Home