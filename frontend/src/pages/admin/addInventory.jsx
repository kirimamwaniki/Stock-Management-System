import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import api from "../../api/axiosInstances";
import { useLocation } from "react-router-dom";
import Modification from "./modifyPart";
import Shelfdropdown from "../../components/shelfDropdown";
import "../../css/head.css";
import "../../css/addInventory.css"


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

    return <div className="form-page">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>

        <form className="official-form" onSubmit={handleSubmit}>
            <h4>ADD A PART NUMBER</h4>
            <input 
            id="part-no"
            type="text" 
            placeholder="part Number"
            value={partNo}
            onChange={(e) => setPartNo(e.target.value)}/>

            <select 
            name="" id="shelf-no"
            value={shelfNo}
            onChange={(e) => setShelfNo(e.target.value)}>
                <option value="shelf No">Select shelf no</option>
                <Shelfdropdown />
            </select>

            <input 
            placeholder="quantity"
            type="text" 
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            /><br />

            <input 
            placeholder="description"
            type="text" 
            value={description}
            onChange={(e) => setDesc(e.target.value)}
            /><br />

            <input 
            placeholder="brand"
            type="text" 
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            /><br />

            <button type="submit"
            style={{marginBottom: "10px"}}>Add record</button>
        </form>

    </div>

}

export default AddInventory