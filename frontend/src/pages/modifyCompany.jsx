import { Link } from "react-router-dom"
import { useState } from "react";
import "../css/modifyPart.css"
import api from "../api/axiosInstances";
import Boxdropdown from "../components/boxDropdown";

function ModifyCompany({
    company,
    onClose,
    setCompanies,
}) {
    const [companyName, setCompanyName] = useState(
        company?.companyName || ""
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.put(
                `updateCompany/${company.companyName}/`,
                {
                    companyName: companyName
                }
            );

            console.log(response.data);

            const updated = await api.get("company/");

            console.log("Updated companies:", updated.data);

            setCompanies(updated.data);

            alert("Updated company successfully");

            onClose();

        } catch (error) {
            console.log(error.response?.data);
        }
    };

    return (
        <div className="modal-overlay">

            <form
                className="modify-form"
                onSubmit={handleSubmit}
            >

                <h2>
                    MODIFY FOR: {company?.companyName}
                </h2>

                <input
                    type="text"
                    value={companyName}
                    onChange={(e) =>
                        setCompanyName(e.target.value)
                    }
                />

                <button type="submit">
                    Modify company
                </button>

                <button
                    type="button"
                    onClick={onClose}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}
export default ModifyCompany