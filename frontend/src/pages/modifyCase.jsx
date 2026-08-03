import { useState } from "react";


function ModifyCase({onClose, selectedProduct, setCases}){

    const [quantity, setQuantity] = useState("");
    const [caseNo, setCaseNo] = useState("");
    const [dateSupplied, setDate] = useState ("");
    const [Delivered_to, setDeliveredTo] = useState("");

    const handleSubmit = async (e) => {
        
    }

    return(
        <>
        <div className="form-page">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

            <form onSubmit={handleSubmit} 
            className="official-form">
                <input type="number"  
                placeholder="Modify quantity" 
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
                placeholder="Modify Case number"
                value={caseNo}
                onChange={(e) => setCaseNo(e.target.value)}/><br />
                
                <button
                className="submit-btn">Modify Case</button>

                <button
                onClick={onClose}
                className="submit-btn">
                    Cancel
                </button>

            </form>
        </div>
        </>
    )
}

export default ModifyCase