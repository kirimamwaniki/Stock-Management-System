import "../css/navbar.css"
import { NavLink } from "react-router-dom";


function Navbar() {

  const logout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    window.location.href = "/login";
  }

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

        <li style={{float: "right"}}>
          <button onClick={logout}>Log out</button>
        </li>

      </ul>
    </>
  );
}

export default Navbar;
