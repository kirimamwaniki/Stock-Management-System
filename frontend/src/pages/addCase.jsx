import { useState, useEffect } from "react"
import axios from "axios"

function AddCase() {

    //state to store records to be received/pushed from django server
    const [products, setProducts] = useState([]);
    const [quantity, setQuantity] = useState("");
    const [caseNo, setCaseNo] = useState("");
    const [partNo, setPartNo] = useState("");
    //sets the values requested from the db to the state
    useEffect( () => {

        axios.get(
            "http://127.0.0.1:8000/api/products/"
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
                const response1 = await axios.post(
                    "http://127.0.0.1:8000/api/add_case/",
                    {
                        partNo,
                        quantity,
                        caseNo
                    }
                )

                const response2 = await axios.patch(
                    `http://127.0.0.1:8000/api/products/${partNo}/`,
                    {
                        quantity : updatedQuantity
                    }
                )

                alert("case record successfuly")
                console.log(response1.data);
                console.log(response2.data);

            } catch(error) {
                
                alert("cannot add record 😥")
                console.log(error);

            }

        } else alert("not enough parts");

    };

    
    return <div className="modify-container">
        <div className="centered-container">


            <form onSubmit={handleSubmit} className="modify-form">

                <br />
                <select 
                value={partNo}
                onChange={(e) => setPartNo(e.target.value)}>

                    <option value="select">select a part no</option>

                        {products.map((product) =>(
                            <option
                            key = {product.partNo}
                            value={product.partNo}>
                                {product.partNo}    
                            </option>
                        ))}
                </select> <br />

                <input type="number"  
                placeholder="how much quantity" 
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}/> <br />

                <input type="number" 
                placeholder="Case number"
                value={caseNo}
                onChange={(e) => setCaseNo(e.target.value)}/><br />
                
                <button>Add Case</button> <br />


            </form>
        </div>
    </div>

}

export default AddCase