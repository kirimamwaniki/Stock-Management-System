import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios";
import { useLocation } from "react-router-dom";
import Modification from "./modifyPart";
import Shelfdropdown from "../components/shelfDropdown";

function AddInventory (){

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


    const handleSubmit = async (e) => {
 
        e.preventDefault();

        const recordExists = products.some(
            product => product.partNo === partNo
        ); 

        if (recordExists) {
            alert("record exists")
            return;
        }
 
        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/api/products/",
                {
                    partNo,
                    quantity,
                    shelfNo
                }
            );

            alert("added record successfuly")
            console.log(response.data);

        } catch(error) {
            
            alert("cannot add record 😥")
            console.log(error);

        }
    };
    const [partNo, setPartNo] = useState("");
    const [shelfNo, setShelfNo] = useState("");
    const [quantity, setQuantity] = useState("");

    return <div className="modify-container">

        <div className="centered-container">

            <p>Add an Inventory</p>
                <form className="modify-form" onSubmit={handleSubmit}>
                    <label htmlFor="part-no">Part Number</label>
                    <input 
                    type="text" 
                    value={partNo}
                    onChange={(e) => setPartNo(e.target.value)} 
                    /> <br />

                    <select 
                    name="" id=""
                    value={shelfNo}
                    onChange={(e) => setShelfNo(e.target.value)}>
                        <option value="shelf No">Select shelf no</option>
                        <Shelfdropdown />
                    </select> <br />

                    <label htmlFor="quantity">Quantity</label>
                    <input 
                    type="text" 
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    /><br />

                    <button type="submit"
                    style={{marginBottom: "10px"}}>Add record</button>
                </form>

        </div>
    </div>

}

export default AddInventory