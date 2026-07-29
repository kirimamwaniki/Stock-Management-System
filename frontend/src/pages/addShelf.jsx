import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosInstances";
import { useParams } from "react-router-dom";


function AddShelf ({onClose, shelfUpdates, shelves}) {
    const [shelf_ID, addShelfNo] = useState("")

    const { floor_no } = useParams();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const shelfConfirm = shelves.find(
            shelf => shelf.shelf_ID === shelf_ID
        )

        if (shelfConfirm) {
            alert("shelf already exists");
            return;
        }

        try {

            const response = await api.post(
                "postShelf/",
                {
                    shelf_ID,
                    floor_no
                }
            );

            alert("added shelf")
            console.log(response.data);
            const updated = await api.get(`floor/${floor_no}`);
            shelfUpdates(updated.data.shelves)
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
                <h1>Add shelf for floor {floor_no}</h1>
            </div>
                <input type="text" 
                placeholder="Shelf Number"
                    value={shelf_ID}
                    onChange={(e) => addShelfNo(e.target.value)}
                /> 
                
                <button type="submit"
                className="submit-btn"
                style={{marginBottom: "15px"}}>Add Shelf</button>

                <button
                onClick={onClose}
                className="submit-btn">
                    Cancel
                </button>
            </form>
        
    </div>
} 

export default AddShelf