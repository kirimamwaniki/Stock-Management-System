import Navbar from "../components/Navbar";
import '../css/guide.css';

import home from "../assets/inventory1.png";
import box from "../assets/box.png";
import Case from "../assets/case.png";
import company from "../assets/company.png";
import Compartments from "../assets/compartments.png";
import user from "../assets/user.png";
import pic1 from "../assets/install1.png";
import pic2 from "../assets/install2.png";
import pic3 from "../assets/install3.png";
import pic4 from "../assets/install4.png";


import { Link } from "react-router-dom";

function Guide(){

    const role = sessionStorage.getItem("role");

    console.log(role)
    return(<>
    <Navbar />

    <div className="inventory-page">

        <div className="info-guide">

            {role === 'Staff' &&(<>
            <p className="info">
                To install the web browser as an application,
                 follow the following steps bellow: <br /><br />

                 <ul>
                    <div className="first half">                       
                    <li>
                        First, click on the 
                        options in your web browser <br /><br />
                        
                        <img src={pic1} alt="" />
                    </li>

                    <li>
                        Once opened the options, navigate to
                        Cast, save and share option <br /><br />

                        <img src={pic2} alt="" />
                    </li>

                    </div>

                    <div className="second half">
                        <li>
                            Hover your mouse and navigate to 
                            Install Stock management system <br /><br />
                            <img src={pic3} alt="" />
                        </li>

                        <li>
                            If given the option to install, this will be direct
                            just click on the pop up. <br /><br />

                            <img src={pic4} alt="" />
                        </li>

                    </div>
                 </ul>

            </p>
           
            </>)}
            
            <span className="admin-part">
            {role === 'admin' &&(<>
            <h3>
            Find the below images for guiding you on application
            navigation.
            </h3> <br />

            <Link to='/Installapp'>Guide to install web application </Link> <br /><br />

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
            )} </span>
        </div>
    </div>
    </>)
}

export default Guide