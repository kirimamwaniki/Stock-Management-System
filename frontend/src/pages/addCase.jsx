import { useState, useEffect } from "react"
import api from "../api/axiosInstances";

function AddCase({onClose, Cases, setCases}) {

    //state to store records to be received/pushed from django server
    const [products, setProducts] = useState([]);
    const [quantity, setQuantity] = useState("");
    const [caseNo, setCaseNo] = useState("");
    const [partNo, setPartNo] = useState("");
    const [dateSupplied, setDate] = useState ("");
    const [Delivered_to, setDeliveredTo] = useState("");
    //sets the values requested from the db to the state
    useEffect( () => {

        api.get(
            "products/"
        ) .then(response => {
            setProducts(response.data)
        }) .catch(error => {
            console.log(error);
        })
    }, []);

    //handles values to be submited and submits them to db
    const handleSubmit = async (e) => {

        //prevents page from reloading
        e.preventDefault();

        const quantityConfirm = products.find(
            product => product.partNo === partNo
        )

        if (!quantityConfirm) {
            alert("Part not found");
            return;
        }

        const updatedQuantity =quantityConfirm.quantity - Number(quantity)

        if (quantityConfirm.quantity >= Number(quantity)){
            try{
                const response1 = await api.post(
                    "add_case/",
                    {
                        partNo,
                        quantity,
                        caseNo,
                        dateSupplied,
                        Delivered_to
                    }
                )

                const response2 = await api.patch(
                    `patch_part/${partNo}/`,
                    {
                        quantity : updatedQuantity
                    }
                )

                alert("case record successfuly")
                console.log(response1.data);
                console.log(response2.data);
                const updated = await api.get("case/");
                setCases(updated.data)
                onClose();
            }catch(error) {
                
                alert("cannot add record 😥")
                console.log(error);

            }

        } else{ 
            alert("not enough parts");
            return;
        }

    };


    
    return <div className="form-page">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
        <form onSubmit={handleSubmit} 
        className="official-form">

            <h4>ADD CASE NO</h4>

            <input list="part" 
            value={partNo}
            onChange={(e) => setPartNo(e.target.value)}
            placeholder="select part number .. "/>
            <datalist 
            id="part"
            >

                {products.map((product) =>(
                    <option
                    key = {product.partNo}
                    value={product.partNo}>
                        {product.partNo}    
                    </option>
                ))}
            </datalist> 

            <input type="number"  
            placeholder="how much quantity" 
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}/> <br />

            <input type="date" 
            value={dateSupplied}
            onChange={(e) => 
                setDate(e.target.value)
            }/>

            <input type="text"
            placeholder="Delivered to"
            value={Delivered_to}
            onChange={(e) =>
                setDeliveredTo(e.target.value)
            } />

            <input type="text" 
            placeholder="Case number"
            value={caseNo}
            onChange={(e) => setCaseNo(e.target.value)}/><br />
            
            <button
            className="submit-btn">Add Case</button>

            <button
            onClick={onClose}
            className="submit-btn">
                Cancel
            </button>


        </form>
    </div>

}

export default AddCase