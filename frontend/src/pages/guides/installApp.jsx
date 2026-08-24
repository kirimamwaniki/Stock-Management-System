import Navbar from "../../components/Navbar";
import "../../css/install.css";
import pic1 from "../../assets/install1.png";
import pic2 from "../../assets/install2.png";
import pic3 from "../../assets/install3.png";
import pic4 from "../../assets/install4.png";



function Install(){

    return(<>
        <Navbar />
        <div className="inventory-page">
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
        </div>
    </>)
}

export default Install