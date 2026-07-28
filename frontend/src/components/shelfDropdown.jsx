import { useState, useEffect } from "react";
import api from "../api/axiosInstances";

function Shelfdropdown({ floorNo }) {

    const [shelves, setShelves] = useState([]);

    useEffect(() => {
        api.get("shelf/")
            .then(response => {
                setShelves(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    const filteredShelves = floorNo
        ? shelves.filter(shelf => String(shelf.floor_no) === String(floorNo))
        : [];

    return (
        <>
            {filteredShelves.map((shelf) => (
                <option
                    key={shelf.shelfNo}
                    value={shelf.shelfNo}
                >
                    {shelf.shelf_ID}
                </option>
            ))}
        </>
    );
}

export default Shelfdropdown;