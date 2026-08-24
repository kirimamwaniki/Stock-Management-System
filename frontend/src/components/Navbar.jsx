import "../css/navbar.css";
import { useState, useEffect } from "react";
import {  NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import logo from "../assets/symphony.jpeg";
import api from "../api/axiosInstances";

function Navbar() {

  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  const role = sessionStorage.getItem('role');

  useEffect(() => {

    api.get("user/")
    .then((response) => {

      setUser(response.data);

    })
    .catch((error) => {

      console.log(error);

    });

}, []);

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

            {role === 'admin' && (
              <NavLink to='/UserCreation' className={({ isActive }) =>
              isActive ? "links active" : "links"}>
                Users
              </NavLink>
            )}

            {role === 'admin' && (
              <NavLink to='/companies' className={({ isActive }) =>
              isActive ? "links active" : "links"}>
                Companys
              </NavLink>
            )}

            <NavLink to="/guide" className={({ isActive }) =>
              isActive ? "links active" : "links"
            }>
              Guide
            </NavLink>


        </div>

        <div className="right-corner">

          {user && (
            <div className="user-info">
              <span className="username">
                {user.username}
              </span>

              <span className="role">
                {user.role}
              </span>
            </div>
          )}

          <div className="tooltip-cont">

            <FontAwesomeIcon
              icon={faUser}
              className="profile-picture"
              onClick={() => setOpen(prev => !prev)}
            />

            {open && (
              <div className="dropdown-menu">

                <button onClick={logout}>
                  Log out
                </button>

              </div>
            )}

          </div>

        </div>
      </nav>
    </div>
  );
}

export default Navbar;
