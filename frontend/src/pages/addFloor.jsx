import { useState, useEffect } from "react";

import api from "../api/axiosInstances";

function AddFloor ({onClose, Floors, setFloors}){

    const [floor_no, setFloorNo] = useState("");
    const [location_ID, setLocation] = useState("BFR_590");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const floorConfirm = Floors.find(
            floor => floor.floor_no === Number(floor_no)
        );

        if(floorConfirm){
            alert("floor already exists");
            return;
        }

        try{
            const response = await api.post(
                "postFloor/",
                {
                    floor_no,
                    location_ID
                }
            );

            alert("added floor");
            console.log(response.data);
            const updated = await api.get("floor/");
            setFloors(updated.data)
        } catch(error){
            console.log(error);
        }
    }

    return(
        <div className="form-page">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

            <form onSubmit={handleSubmit} className="official-form">

                <input type="number"
                value={floor_no}
                onChange={(e) => 
                    setFloorNo(e.target.value)
                } 
                placeholder="Enter floor number"/>

                <input type="text"
                value={location_ID}
                onChange={(e) => 
                    setLocation(e.target.value)
                }
                placeholder="Enter location ID" />

                <button
                type="submit"
                className="submit-btn">
                    Add Floor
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
    )
}

export default AddFloor