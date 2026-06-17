import "../css/navbar.css"
import { NavLink } from "react-router-dom";


function Navbar() {
  return (
    <>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) =>
            isActive ? "links active" : "links"
          }>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="caseNo/" className={({ isActive }) =>
            isActive ? "links active" : "links"
          }>
            Cases
          </NavLink>
        </li>

      </ul>
    </>
  );
}

export default Navbar;
