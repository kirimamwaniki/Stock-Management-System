import { Link } from "react-router-dom"
import AddInventory from "./addInventory"
import InventoryList from "../components/inventoryList"

function Home() {

    const part = {
    partNo: "P001",
    shelfNo: "S12",
    dateReceived: "2026-06-09",
    dateSupplied: "2026-06-10",
    quantity: 100,
    floor: 2,
    caseNo: 201345697
    };

    return <div className="welcome">
        Welcome to the main page.

        <button style={{marginRight: "10px"}}> 
            <Link to="/addInventory">
                Add Inventory
            </Link>
        </button>
        
        <button>
            <Link to="/addShelf">
                Add Shelf
            </Link>
        </button>

        <div className="table-data">
            <InventoryList part={part}/>
        </div>
    </div>
}

export default Home