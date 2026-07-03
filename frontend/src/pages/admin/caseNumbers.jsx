import "../../css/caseNumbers.css";
import { useEffect, useState } from "react";
import api from "../../api/axiosInstances";
import { Link } from "react-router-dom";
import Navbar from '../../components/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";


function CaseNo (){

    const [Case, setCases] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {

        api.get(
        "http://127.0.0.1:8000/api/case/"
        )
        .then(response => {
        setCases(response.data);
        })
        .catch(error => {
        console.log(error);
        });

    }, []);

        const exportToExcel = () => {
    
            const worksheet = XLSX.utils.json_to_sheet(Case);
    
            const workbook = XLSX.utils.book_new();
    
            XLSX.utils.book_append_sheet(
                workbook,
                worksheet,
                cases
            )
    
            XLSX.writeFile(
                workbook,
                cases.xlsx
            )
        }
    

    return(
    <>
    <Navbar />
    <div className="case-page">

        <div className="case-header">

            <div>
                <h1>Case Numbers</h1>
                <p>Manage case numbers for parts.</p>
            </div>

            <div className="case-buttons">
                <button 
                className="secondary-btn"
                style={{marginRight: "10px"}}
                onClick={exportToExcel}>
                    Export
                </button> 

                <Link to="/AddCase"
                className="btn-link">
                <button 
                className="primary-btn"
                style={{marginRight: "10px"}}> 
                        Add Case
                    
                </button> </Link>

            </div>
        </div>
        
        <div className="case-card">
            <div className="card-top">
                <div className="search-box">
                    <FontAwesomeIcon icon={faMagnifyingGlass} />

                    <input 
                    type="text" 
                    placeholder="Search product.. " 
                    className="search-input"
                    value={searchTerm}
                    onChange={ (e) => 
                        setSearchTerm(e.target.value)
                    }
                    />

                </div>
            </div>
            <table className="Case-table" >
                
                <thead>
                    <tr >
                        <th >Part No</th>

                        <th >Date supplied</th>
                        
                        <th >Quantity</th>

                        <th>Case No</th>
                        
                    </tr>
                </thead>

                <tbody>
                    {Case.map((Case) => (
                        <tr key={Case.partNo}>
                            <td>{Case.partNo}</td>
                            <td>{Case.dateSupplied}</td>
                            <td>{Case.quantity}</td>
                            <td>{Case.caseNo}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
    </>)
}

export default CaseNo