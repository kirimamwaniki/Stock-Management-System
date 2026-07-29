import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import api from "../api/axiosInstances";
import { useLocation } from "react-router-dom";
import Modification from "./modifyPart";
import Shelfdropdown from "../components/shelfDropdown";
import "../css/head.css";
import "../css/addInventory.css"


function AddInventory ({onClose}){

    const [products, setProducts] = useState([]);
    const [partNo, setPartNo] = useState("");
    const [shelfNo, setShelfNo] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDesc] = useState("");
    const [brand, setBrand] = useState("");
    const [Floors, setFloors] = useState([]);
    const [floor_no, setFloorNo] = useState("");
    const [dateReceived, setDateReceived] = useState("");


    useEffect(() => {
        
        api.get(
            "floor/"
        ).then(response => {
            setFloors(response.data)
        }).catch(error => {
            console.log(error);
        });
    }, []);


    useEffect(() => {

        api.get(
        "products/"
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
                "part/",
                {
                    partNo,
                    quantity,
                    brand,
                    description,
                    shelfNo,
                    dateReceived
                }
            );
            alert("added record successfuly")
            console.log(response.data);
            const updated = await api.get("products/");
            setProducts(updated.data);
            onClose(); 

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
            onChange={(e) => setPartNo(e.target.value)}
            />

            <select name="" id=""
            value={floor_no}
            onChange={(e) =>
                setFloorNo(e.target.value)
            }>
                <option value="Floor no">Select Floor</option>
                {Floors.map((floor) => (
                    <option
                    key={floor.floor_no}
                    value={floor.floor_no}>
                        Floor {floor.floor_no}
                    </option>
                ))}
            </select>


            <select 
            name="" id="shelf-no"
            value={shelfNo}
            onChange={(e) => setShelfNo(e.target.value)}
            >
                <option value="shelf No">Select shelf no</option>
                <Shelfdropdown 
                floorNo = {floor_no}
                />
            </select>

            <input type="date" 
            value={dateReceived}
            onChange={(e) =>
                setDateReceived(e.target.value)
            }/>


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
            style={{marginBottom: "10px"}}
            className="submit-btn">
                Add record
            </button>

            <button
                type="button"
                onClick={onClose}
                className="submit-btn"
            >
                Cancel
            </button>

        </form>

    </div>

}

export default AddInventory