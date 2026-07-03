import "../css/nav.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

function Nav () {

      const [open, setOpen] = useState(false);
      const logout = () => {
    
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
    
        window.location.href = "/";
      }
    

    return(<>
        <nav className="top-navbar">
            <div className="Left-corner">
                <div className="home-cont">
                    <FontAwesomeIcon icon={faHouse} 
                    className="home-picture"/>
                </div>
            </div>

            <div className="right-corner">
                <div className="tooltip-cont">
                    <FontAwesomeIcon icon={faUser} 
                    className="profile-picture"/>

                    {open && (
                        <div className="dropdown-menu">
                            <button onClick={logout}>Log out</button>
                        </div>
                    )}
                </div>

            </div>



        </nav>

    </>)

}

export default Nav;