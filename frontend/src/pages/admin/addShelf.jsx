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

    return <div className="modify-container">

        <div className="centered-container">

            <p
            className="heads"
            >
                <h2>add a shelf</h2>
            </p>
            <form className="modify-form" onSubmit={handleSubmit}>
                <label htmlFor="shelf-no">Shelf Number</label>
                <input type="text" 
                    value={shelfNo}
                    onChange={(e) => addShelfNo(e.target.value)}
                /> <br />
                
                <label htmlFor="floor">Floor</label>
                <input type="text" 
                    value={floor}
                    onChange={(e) => addFloor(e.target.value)}
                /> <br />

                <button type="submit"
                style={{marginBottom: "15px"}}>Add Shelf</button>
            </form>
        </div>

        
    </div>
} 

export default AddShelf