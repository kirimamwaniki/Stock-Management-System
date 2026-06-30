import { Link } from "react-router-dom"
import AddInventory from "./addInventory"
import InventoryList from "../../components/inventoryList"
import "../../css/nav2.css"
import { useEffect, useState } from "react";
import api from "../../api/axiosInstances";
import * as XLSX from "xlsx";
import profileIcon from "../../assets/profile.png";
import Navbar from '../../components/Navbar';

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



    return <div className="welcome">
        <Navbar />
        <div className="header">

            <form 
            className="search-container" 
            >
                <input 
                type="text" 
                placeholder="Search product.. " 
                className="search-input"
                value={searchTerm}
                onChange={ (e) => 
                    setSearchTerm(e.target.value)
                }
                />
            </form>

            <div className="buttons">

                <button 
                style={{marginRight: "10px"}}
                onClick={exportToExcel}>
                        Export
                </button> 

                <button style={{marginRight: "10px"}}> 
                    <Link to="/addInventory" 
                    style={{textDecoration: "none"}}
                    className="btn-link">
                        Add Inventory
                    </Link>
                </button>
                
                <button>
                    <Link to="/addShelf" 
                    style={{textDecoration: "none"}}
                    className="btn-link">
                        Add Shelf
                    </Link>
                </button>      
            </div>   
        </div>

        <div className="table-data">
            <InventoryList
                products={filteredProducts}
                setProducts={setProducts}
            />
        </div>

    </div>
}

export default Home