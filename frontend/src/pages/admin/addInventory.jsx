import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import api from "../../api/axiosInstances";
import { useLocation } from "react-router-dom";
import Modification from "./modifyPart";
import Shelfdropdown from "../../components/shelfDropdown";
import "../../css/head.css"


function AddInventory (){

    const [products, setProducts] = useState([]);
    const [partNo, setPartNo] = useState("");
    const [shelfNo, setShelfNo] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDesc] = useState("");
    const [brand, setBrand] = useState("");

    useEffect(() => {

        api.get(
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

            const response = await api.post(
                "products/",
                {
                    partNo,
                    quantity,
                    brand,
                    description,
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

    return <div className="modify-container">

        <div className="centered-container">

            <p className="heads"
            >
                <h2>Add an Inventory</h2>
            </p>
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

                    <label htmlFor="Desc">Description</label>
                    <input 
                    type="text" 
                    value={description}
                    onChange={(e) => setDesc(e.target.value)}
                    /><br />

                    <label htmlFor="quantity">Brand</label>
                    <input 
                    type="text" 
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    /><br />

                    <button type="submit"
                    style={{marginBottom: "10px"}}>Add record</button>
                </form>

        </div>
    </div>

}

export default AddInventory