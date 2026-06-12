import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios";
import { useLocation } from "react-router-dom";
import Modification from "./modifyPart";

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
            products => products.partNo === partNo);

        if (recordExists) {
            <Modification />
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

    return <div className="part-registration">

        <p>{products.partNo}</p>

        <form className="part-form" onSubmit={handleSubmit}>
            <label htmlFor="part-no">Part Number</label>
            <input 
            type="text" 
            value={partNo}
            onChange={(e) => setPartNo(e.target.value)} 
            /> <br />

            <label htmlFor="shelf-no">Shelf Number</label>
            <input 
            type="text" 
            value={shelfNo}
            onChange={(e) => setShelfNo(e.target.value)}
            /><br />

            <label htmlFor="quantity">Quantity</label>
            <input 
            type="text" 
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            /><br />

            <button type="submit">Add record</button>
        </form>
    </div>

}

export default AddInventory