import "../css/inventoryList.css"
import { Link } from "react-router-dom"



function InventoryList ({products}) {

    function Delete () {
        alert("are you sure you want to delete")
    }

    return <div className="inventory-page">

        <table className="inventory-table" >
            
            <thead>
                <tr >
                    <th >Part No</th>

                    <th >
                        <select name="destination" required>
                            <option value="select"> Shelf 1</option>
                            <option value="1">Shelf 2</option>
                            <option value="2"> Shelf 3</option>
                        </select>
                    </th>

                    <th >Date Received</th>
                    
                    <th >Quantity</th>
                    
                    <th >
                        <select name="destination" required>
                            <option value="select">Floor 1</option>
                            <option value="1">Floor 3</option>
                            <option value="2"> Floor 2</option>
                        </select>
                    </th>
                    
                    <th> actions</th>
                </tr>
            </thead>

            <tbody>
                {products.map((product) => (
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
                            
                            <div className="tooltip-container">
                                <button onClick={Delete}>🗑️</button>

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