import { Link } from "react-router-dom"
import { useState } from "react";
import "../css/modifyPart.css"
import axios from "axios";
import { useLocation } from "react-router-dom"; //recieve product
import Shelfdropdown from "../components/shelfDropdown";

function Modification () {

    //receive product details
    const location = useLocation();
    const product = location.state?.product;

    //initial records in the field
    const [partNo, setPartNo] = useState(product?.partNo || "");
    const [quantity, setQuantity] = useState(product?.quantity || "");
    const [shelfNo, setShelfNo] = useState(product?.shelfNo || "");

    //submit modification details
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.put(
                `http://127.0.0.1:8000/api/products/${partNo}/`,
                {
                    partNo,
                    shelfNo,
                    quantity
                }
            );

            alert("updated record successfuly")
            console.log(response.data);

        } catch(error) {

            console.log(error.response?.data);

        }
    }; 


    return <div className="modify-container">

        <div className="centered-container">

            <p style={{fontWeight: "bold"}}>Modify for {partNo}</p>
            
            <form action="" className="modify-form" onSubmit={handleSubmit}>

                <label htmlFor="quantity-input">
                    Add quantity
                </label>
                <input type="text" 
                className="quantity-input"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                />

                <select name="" 
                className="shelf"
                value={shelfNo}
                onChange={(e) => setShelfNo(e.target.value)}
                >
                    <option value="Shelf">Select Shelf</option>
                    <Shelfdropdown />
                </select>

                <button className="modify-btn">Modify part</button>
            </form>

            <Link className="case-link"> <i> Add a case</i></Link>

            
        </div>
    </div>

}

export default Modification