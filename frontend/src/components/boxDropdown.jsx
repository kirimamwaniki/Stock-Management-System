import { useState, useEffect } from "react";
import api from "../api/axiosInstances";

function Boxdropdown({ floorNo }) {

    const [boxes, setBoxes] = useState([]);

    useEffect(() => {
        api.get("box/")
            .then(response => {
                setBoxes(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    const filteredBoxes = floorNo
        ? boxes.filter(box => String(box.floor) === String(floorNo))
        : [];

    return (
        <>
            {filteredBoxes.map((box) => (
                <option
                    key={box.boxNo}
                    value={box.boxNo}
                >
                    {box.box_ID}
                </option>
            ))}
        </>
    );
}

export default Boxdropdown;