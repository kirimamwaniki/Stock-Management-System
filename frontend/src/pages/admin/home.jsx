import "../../css/home.css";
import { Link } from "react-router-dom";
import AddInventory from "./addInventory";
import InventoryList from "../../components/inventoryList"
import { useEffect, useState } from "react";
import api from "../../api/axiosInstances";
import * as XLSX from "xlsx";
import profileIcon from "../../assets/profile.png";
import Navbar from '../../components/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

function Home() {


    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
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

                <Link to="/addInventory" 
                style={{textDecoration: "none"}}
                style={{marginRight: "10px"}}
                className="btn-link">
                <button className="primary-btn">
                    + Add Inventory
                </button>
                </Link>
                
                <Link to="/addShelf" 
                style={{textDecoration: "none"}}
                className="btn-link">
                <button className="secondary-btn">
                    + Add Shelf
                </button>
                </Link>

            </div>

        </div>

        <div className="inventory-card">

            <div className="inventory-top">

                <div className="search-box">
                    <FontAwesomeIcon icon={faMagnifyingGlass} />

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
        </div>

    </div>
    </>) 
}

export default Home