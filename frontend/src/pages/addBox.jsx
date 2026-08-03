import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosInstances";
import { useParams } from "react-router-dom";


function AddBox ({onClose, boxUpdates, boxes}) {
    const [box_ID, addBoxNo] = useState("")

    const { floor_no } = useParams();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const boxConfirm = boxes.find(
            box => box.box_ID === box_ID
        )

        if (boxConfirm) {
            alert("box already exists");
            return;
        }

        try {

            const response = await api.post(
                "postBox/",
                {
                    box_ID,
                    floor: floor_no
                }
            );

            alert("added box")
            console.log(response.data);
            const updated = await api.get(`floor/${floor_no}`);
            boxUpdates(updated.data.boxes)
            onClose();

        } catch(error) {

            console.log(error);

        }
    };

    
    return <div className="form-page">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
            <form className="official-form" onSubmit={handleSubmit}>
                <div>
                <h1>Add box for floor {floor_no}</h1>
            </div>
                <input type="text" 
                placeholder="Box Number"
                    value={box_ID}
                    onChange={(e) => addBoxNo(e.target.value)}
                /> 
                
                <button type="submit"
                className="submit-btn"
                style={{marginBottom: "15px"}}>Add Box</button>

                <button
                onClick={onClose}
                className="submit-btn">
                    Cancel
                </button>
            </form>
        
    </div>
} 

export default AddBox