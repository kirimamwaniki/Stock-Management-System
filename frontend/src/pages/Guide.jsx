import Navbar from "../components/Navbar";
import '../css/guide.css';

import home from "../assets/inventory1.png";
import box from "../assets/box.png";
import Case from "../assets/case.png";
import company from "../assets/company.png";
import Compartments from "../assets/compartments.png";
import user from "../assets/user.png";

import { Link } from "react-router-dom";

function Guide(){

    const role = sessionStorage.getItem("role");

    return(<>
    <Navbar />

    <div className="inventory-page">

        <div className="info-guide">
            <h3>
            Find the below images for guiding you on application
            navigation.
            </h3> <br />

            <Link to='/Installapp'>Guide to install web application </Link> <br /><br />
            {role === 'admin' &&(<>
            Home page navigation.
            <img src={home} alt="" /> 

            Cases page navigation.
            <img src={Case} alt="" />

            Compartments page navigation.
            <img src={Compartments} alt="" />

            Adding a box page navigation.
            <img src={box} alt="" />

            User registration and management page 
            navigation

            <img src={user} alt="" />
            
            companies registration and management
            navigation

            <img src={company} alt="" />
                </>
            )}
        </div>
    </div>
    </>)
}

export default Guide