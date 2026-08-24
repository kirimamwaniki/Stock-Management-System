import "../css/head.css";
import "../css/addInventory.css"

import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import api from "../api/axiosInstances";
import { useLocation } from "react-router-dom";

import Modification from "./modifyPart";
import Boxdropdown from "../components/boxDropdown";



function AddInventory ({onClose, setProducts, products}){

    const [partNo, setPartNo] = useState("");
    const [boxNo, setBoxNo] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDesc] = useState("--");
    const [brand, setBrand] = useState("--");
    const [Floors, setFloors] = useState([]);
    const [floor_no, setFloorNo] = useState("");
    const [dateReceived, setDateReceived] = useState("");
    const [companyName, setCompanyName] = useState('');
    const [airway, setAirway] = useState("");
    const [company, setCompany] = useState([]);

    useEffect(() => {
        api.get(
            "company/"
        ).then(response => {
            setCompany(response.data)
        }).catch(error => {
            console.log(error);
        })
    }, []);

    useEffect(() => {
        
        api.get(
            "floor/"
        ).then(response => {
            setFloors(response.data)
        }).catch(error => {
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
                    box: boxNo,
                    dateReceived,
                    company: companyName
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
            <div className="fill">
            <label htmlFor="part">Part: </label>
            <input 
            name="part"
            id="part-no"
            type="text" 
            placeholder="part Number"
            value={partNo}
            onChange={(e) => setPartNo(e.target.value)}
            />

            <label htmlFor="airway">Airway Bill: </label>
            <input 
            name="airway"
            type="text" 
            placeholder="Airway Bill"
            value={airway}
            onChange={(e) => setAirway(e.target.value)}
            required
            />

            <label htmlFor="Floor">Select Floor: </label>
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

            <label htmlFor="Supplier">Select Supplier: </label>
            <select
            name="Supplier"
            placeholder="Supplier"
            value={companyName}
            onChange={(e) => 
                setCompanyName(e.target.value)
            }>
                <option value="">Select Company: </option>
                {company.map((company) => (
                    <option
                    key={company.companyName}
                    value={company.companyName}>
                        {company.companyName}
                    </option>
                ))}
            </select>

            <label htmlFor="Box No">Select Box No: </label>
            <select 
            name="Box No" id="box-no"
            value={boxNo}
            onChange={(e) => setBoxNo(e.target.value)}
            >
                <option value="box No">Select box no</option>
                <Boxdropdown 
                floorNo = {floor_no}
                />
            </select>

            <label htmlFor="Date">Date: </label>
            <input 
            name="Date"
            type="date" 
            value={dateReceived}
            onChange={(e) =>
                setDateReceived(e.target.value)
            }/>

            <label htmlFor="Quantity">Quantity: </label>
            <input 
            name="Quantity"
            placeholder="quantity"
            type="text" 
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            />
            
            <label htmlFor="description">Description: </label>
            <input 
            name="description"
            placeholder="description"
            type="text" 
            value={description}
            onChange={(e) => setDesc(e.target.value)}
            />

            <label htmlFor="brand">Brand: </label>
            <input 
            name="brand"
            type="text" 
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            /> 
            </div>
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