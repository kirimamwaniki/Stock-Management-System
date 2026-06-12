import { useState, useEffect } from "react";
import axios from "axios";

function Shelfdropdown () {

    const [shelves, setShelf] = useState([]);

    useEffect(() => {

        axios.get(
            "http://127.0.0.1:8000/api/shelf/"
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