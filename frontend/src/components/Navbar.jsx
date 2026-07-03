import "../css/navbar.css";
import { useState } from "react";
import profileLink from "../assets/profile.png";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from "@fortawesome/free-solid-svg-icons";

function Navbar() {

  const [open, setOpen] = useState(false);
  const logout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    window.location.href = "/";
  }

  return (
    <div className="navigation">
      <nav>
        <div className="left-side">
            <NavLink to="/Home" className={({ isActive }) =>
              isActive ? "links active" : "links"
            }>
              Home
            </NavLink>

            <NavLink to="/caseNo" className={({ isActive }) =>
              isActive ? "links active" : "links"
            }>
              Cases
            </NavLink>
        </div>

        <div className="right-corner">
          <div className="tooltip-cont">
            <FontAwesomeIcon icon={faUser} className="profile-picture"/>

            {open && (
                <div className="dropdown-menu">
                    <button onClick={logout}>Log out</button>
                </div>
            )}
          </div>

        </div>

      </nav>
    </div>
  );
}

export default Navbar;
