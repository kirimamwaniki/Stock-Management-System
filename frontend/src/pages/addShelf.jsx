import { Link } from "react-router-dom"

function AddShelf () {

    function added() {
        alert("added a record")
    }

    return <div className="shelf-registration">

        <Link to="/">Home</Link>

        <form className="part-form">
            <label htmlFor="shelf-no">Shelf Number</label>
            <input type="text" /> <br />
            
            <label htmlFor="floor">Floor</label>
            <input type="text" /> <br />

            <input type="submit" placeholder="Add Record" onClick={added}/>
        </form>
    </div>
}

export default AddShelf