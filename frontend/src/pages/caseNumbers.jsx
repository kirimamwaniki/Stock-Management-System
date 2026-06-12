import { useEffect, useState } from "react";
import axios from "axios";

function CaseNo (){

    const [Case, setCases] = useState([]);

    useEffect(() => {

        axios.get(
        "http://127.0.0.1:8000/api/case/"
        )
        .then(response => {
        setCases(response.data);
        })
        .catch(error => {
        console.log(error);
        });

    }, []);

    return <div className="case-page">
        
        <div className="header">
            <p>Case Numbers</p>

            <button> 
                Add Case
            </button>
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