import "../css/navbar.css";
import { useState, useRef, useEffect } from "react";
import profileLink from "../assets/profile.png";
import { Navigate, NavLink, replace } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import logo from "../assets/symphony.jpeg";

function Navbar() {

  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const logout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("role");

    navigate("/Login", {replace : true});
  };

  return (
    <div className="navigation">
      <nav>
        <div className="left-side">
          <img src={logo} alt="symphony logo"
          className="Logo"/>
        </div>

        <div className="middle-side">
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

            <NavLink to="/Compartments" className={({ isActive }) =>
              isActive ? "links active" : "links"
            }>
              Compartments
            </NavLink>
        </div>

        <div className="right-corner">
          <div className="tooltip-cont">
            <FontAwesomeIcon icon={faUser} 
            className="profile-picture"
            onClick={ () => 
              setOpen(prev => !prev)
            }/>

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
