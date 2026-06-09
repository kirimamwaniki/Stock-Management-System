import { Link } from "react-router-dom"

function AddInventory (){

    function added() {
        alert("added a record")
    }

    return <div className="part-registration">

        <Link to="/">Home</Link>
        <form className="part-form">
            <label htmlFor="part-no">Part Number</label>
            <input type="text" /><br />

            <label htmlFor="shelf-no">Shelf Number</label>
            <input type="text" /><br />

            <label htmlFor="date-received">Date Received</label>
            <input type="text" /><br />

            <label htmlFor="date-supplied">Date Supplied</label>
            <input type="text" /><br />

            <label htmlFor="quantity">Quantity</label>
            <input type="text" /><br />

            <input type="submit" placeholder="Add Record" onClick={added}/>
        </form>
    </div>

}

export default AddInventory