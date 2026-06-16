import "../css/navbar.css"
import { Link } from "react-router-dom"

function Navbar() {
  return (
    <>
      <ul>
        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="caseNo/">
            Cases
          </Link>
        </li>

        <li>
            <form className="search-container" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Search product.. " className="search-input"/>
              <button type="submit" className="search-btn">search</button>
            </form>
        </li>
      </ul>
    </>
  );
}

export default Navbar;
