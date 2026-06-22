import { useState, useEffect } from "react";
import api from "../api/axiosInstances";

function Shelfdropdown () {

    const [shelves, setShelf] = useState([]);

    useEffect(() => {

        api.get(
            "/shelf/"
        )
        .then(response => {
            setShelf(response.data);
        })
        .catch(error => { 
            console.log(error);
        });

    }, []);

    return <>

        {shelves.map((shelf) => (
            <option
                key={shelf.shelfNo}
                value={shelf.shelfNo}
            >
                {shelf.shelfNo}
            </option>
        ))}
    </>
}

export default Shelfdropdown