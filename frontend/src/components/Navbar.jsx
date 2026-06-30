import "../css/navbar.css";
import { useState } from "react";
import profileIcon from "../assets/profile.png";
import { NavLink } from "react-router-dom";


function Navbar() {

  const [open, setOpen] = useState(false);
  const logout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    window.location.href = "/";
  }

  return (
    <>
      <ul>
        <div className="left-side">
          <li>
            <NavLink to="/Home" className={({ isActive }) =>
              isActive ? "links active" : "links"
            }>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/caseNo" className={({ isActive }) =>
              isActive ? "links active" : "links"
            }>
              Cases
            </NavLink>
          </li>
        </div>

            <li className="right-corner">
              <div className="tooltip-cont">
                <img
                    src={profileIcon}
                    alt=""
                    className="profile-dropdown"
                    onClick={() => setOpen(!open)}
                />

                {open && (
                    <div className="dropdown-menu">
                        <button onClick={logout}>Log out</button>
                    </div>
                )}
            </div>
            </li>

      </ul>
    </>
  );
}

export default Navbar;
