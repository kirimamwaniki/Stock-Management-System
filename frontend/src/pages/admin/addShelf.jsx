import { useState } from "react"
import { Link } from "react-router-dom"
import api from "../../api/axiosInstances";


function AddShelf () {

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post(
                "shelf/",
                {
                    shelfNo,
                    floor
                }
            );

            alert("added shelf")
            console.log(response.data);

        } catch(error) {

            console.log(error);

        }
    };

    const [shelfNo, addShelfNo] = useState("")
    const [floor, addFloor] = useState("")

    return <div className="form-page">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
            <form className="official-form" onSubmit={handleSubmit}>
                <h4>
                    ADD SHELF NUMBER
                </h4>
                <input type="text" 
                placeholder="Shelf Number"
                    value={shelfNo}
                    onChange={(e) => addShelfNo(e.target.value)}
                /> 
                
                <input type="text" 
                    placeholder="floor number"
                    value={floor}
                    onChange={(e) => addFloor(e.target.value)}
                /> 

                <button type="submit"
                style={{marginBottom: "15px"}}>Add Shelf</button>
            </form>
        
    </div>
} 

export default AddShelf