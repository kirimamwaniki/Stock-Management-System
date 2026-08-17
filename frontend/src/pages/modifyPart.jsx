import { Link } from "react-router-dom"
import { useState } from "react";
import "../css/modifyPart.css"
import api from "../api/axiosInstances";
import Boxdropdown from "../components/boxDropdown";

function Modification ({
    product,
    onClose,
    setProducts,
    companies
}) {    //initial records in the field
    const [partNo, setPartNo] = useState(product?.partNo || "");
    const [quantity, setQuantity] = useState(product?.quantity || "");
    const [boxNo, setBoxNo] = useState(product?.boxNo || "");
    const [dateReceived, setDateReceived] = useState(product?.dateReceived || "");
    const [floor_no, setFloorNo] = useState(product?.floor || "");
    const [companyName, setCompany] = useState(product?.companyName || "");

    //submit modification details
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.put(
                `product/${partNo}/`,
                {
                    partNo,
                    boxNo,
                    quantity,
                    dateReceived,
                    companyName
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
                    
                    <h2>MODIFY FOR: {partNo}</h2>

                    <label htmlFor="Quantity">Modify Quantity: </label>
                    <input type="text" 
                    placeholder="Modify quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    />

                    <select name="" 
                    value={boxNo}
                    onChange={(e) => setBoxNo(e.target.value)}
                    >
                        <option value="Box">Select Box</option>
                        <Boxdropdown 
                        floorNo={floor_no}/>
                    </select>

                    <select name="" 
                    value={companyName}
                    onChange={(e) => setCompany(e.target.value)}
                    >
                        <option value="Box">Select company</option>
                        {companies.map((company) => (
                            <option
                            key={company.companyName}
                            value={company.companyName}>
                                {company.companyName}
                            </option>
                        ))}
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

                </form>

        </div>
    )

}

export default Modification