import { useEffect, useState } from "react";
import api from "../../api/axiosInstances";
import { Link } from "react-router-dom";
import Navbar from '../../components/Navbar';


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
    

    return <div className="case-page">
        <Navbar />
        <p className="heads" 
        >
            <h2>Case Numbers</h2>
        </p>

        <div className="header">
            <form 
            className="search-container" 
            >
                <input 
                type="text" 
                placeholder="Search product.. " 
                className="search-input"
                value={searchTerm}
                onChange={ (e) => 
                    setSearchTerm(e.target.value)
                }
                />
            </form> 

            <div className="buttons">
                <button 
                style={{marginRight: "10px"}}> 
                    <Link to="/AddCase"
                    className="btn-link">
                        Add Case
                    </Link>
                </button> 

                <button 
                style={{marginRight: "10px"}}
                onClick={exportToExcel}>
                    Export
                </button> 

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

}

export default CaseNo