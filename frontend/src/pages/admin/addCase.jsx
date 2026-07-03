import { useState, useEffect } from "react"
import api from "../../api/axiosInstances";

function AddCase() {

    //state to store records to be received/pushed from django server
    const [products, setProducts] = useState([]);
    const [quantity, setQuantity] = useState("");
    const [caseNo, setCaseNo] = useState("");
    const [partNo, setPartNo] = useState("");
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

    
    return <div className="form-page">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
            <form onSubmit={handleSubmit} 
            className="official-form">

                <h4>ADD CASE NO</h4>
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
                </select> 

                <input type="number"  
                placeholder="how much quantity" 
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}/> <br />

                <input type="number" 
                placeholder="Case number"
                value={caseNo}
                onChange={(e) => setCaseNo(e.target.value)}/><br />
                
                <button>Add Case</button>


            </form>
    </div>

}

export default AddCase