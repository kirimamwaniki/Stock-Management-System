import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosInstances";
import { useParams } from "react-router-dom";


function AddShelf () {
    const [Shelves, setShelves] = useState([]);
    const [shelf_ID, addShelfNo] = useState("")

    const { floor_no } = useParams();

    useEffect(() => {
        api.get
        (`floor/${floor_no}`)
        .then((response) => {
                setShelves(response.data.shelves);
            })
            .catch((error) => console.log(error));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const shelfConfirm = Shelves.find(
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

            window.location.href = `/floor/${floor_no}`;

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
            </form>
        
    </div>
} 

export default AddShelf