import { Link } from "react-router-dom"
import { useState } from "react";
import "../css/modifyPart.css"
import api from "../api/axiosInstances";
import Shelfdropdown from "../components/shelfDropdown";

function Modification ({
    product,
    onClose,
    setProducts
}) {    //initial records in the field
    const [partNo, setPartNo] = useState(product?.partNo || "");
    const [quantity, setQuantity] = useState(product?.quantity || "");
    const [shelfNo, setShelfNo] = useState(product?.shelfNo || "");
    const [dateReceived, setDateReceived] = useState(product?.dateReceived || "");
    const [floor_no, setFloorNo] = useState(product?.floor || "");
    //submit modification details
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.put(
                `product/${partNo}/`,
                {
                    partNo,
                    shelfNo,
                    quantity,
                    dateReceived
                }
            );

            const updated = await api.get("products/");
            setProducts(updated.data);
            alert("updated record successfuly")
            console.log(response.data);
            onClose();

        } catch(error) {

            console.log(error.response?.data);

        }
    }; 


    return(
        <div className="modal-overlay">
                <div className="shape shape1"></div>
                <div className="shape shape2"></div>
                <div className="shape shape3"></div>
                
                <form action="" className="modify-form" onSubmit={handleSubmit}>
                    
                    <h4>MODIFY FOR: {partNo}</h4>

                    <label htmlFor="quantity-input">
                        Add quantity
                    </label>
                    <input type="text" 
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    />

                    <select name="" 
                    value={shelfNo}
                    onChange={(e) => setShelfNo(e.target.value)}
                    >
                        <option value="Shelf">Select Shelf</option>
                        <Shelfdropdown 
                        floorNo={floor_no}/>
                    </select>

                    <input type="date" 
                    value={dateReceived}
                    onChange={(e) =>
                        setDateReceived(e.target.value)
                    }/>

                    <button
                    type="submit"
                    >Modify part</button>

                    <button
                        type="button"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <Link className="case-link"> <i> ADD A CASE</i></Link>
                </form>

        </div>
    )

}

export default Modification