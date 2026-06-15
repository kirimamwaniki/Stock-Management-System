import { Link } from "react-router-dom"
import AddInventory from "./addInventory"
import InventoryList from "../components/inventoryList"
import "../css/nav2.css"
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {

    const [products, setProducts] = useState([]);

  useEffect(() => {

    axios.get(
      "http://127.0.0.1:8000/api/products/"
    )
    .then(response => {
      setProducts(response.data);
    })
    .catch(error => {
      console.log(error);
    });

  }, []);

    return <div className="welcome">
        <div className="wel">

            <div className="buttons">

                <button style={{marginRight: "10px"}}>
                        Export
                </button> 

                <button style={{marginRight: "10px"}}> 
                    <Link to="/addInventory" style={{textDecoration: "none"}}>
                        Add Inventory
                    </Link>
                </button>
                
                <button>
                    <Link to="/addShelf" style={{textDecoration: "none"}}>
                        Add Shelf
                    </Link>
                </button>      
            </div>   
        </div>

        <div className="table-data">
            <InventoryList
        products={products}
        setProducts={setProducts}
    />
        </div>

        <Link to="/caseNo">See case numbers</Link>
    </div>
}

export default Home