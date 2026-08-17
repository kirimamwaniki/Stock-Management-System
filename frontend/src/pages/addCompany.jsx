import { useState } from "react";

import api from "../api/axiosInstances";

function AddCompany({onClose, companies, setCompanies}){

    const [companyName, setCompany] = useState("");

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        await api.post(
            "postCompany/",
            {
                companyName
            }
        );

        alert("Added company successfully");

        const updated = await api.get("company/");
        setCompanies(updated.data);

        onClose();

    } catch (error) {
        alert("Cannot add company");
        console.log(error.response?.data);
    }
};
    return(
        <div className="form-page">
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

            <form className="official-form" onSubmit={handleSubmit}>
                <div className="fill">
                    <label htmlFor="name">Company Name: </label>

                    <input type="text"
                    value={companyName}
                    onChange={(e) => 
                        setCompany(e.target.value)
                    } />
                </div>

                <button
                type="submit">
                    Add Company Supplier 
                </button>

                <button
                onClick={onClose}>
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default AddCompany
