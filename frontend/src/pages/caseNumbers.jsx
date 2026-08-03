import "../css/caseNumbers.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faL, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import Navbar from '../components/Navbar';
import api from "../api/axiosInstances";
import AddCase from "./addCase";
import ModifyCase from "./modifyCase";


function CaseNo (){

    const [Case, setCases] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [viewModal, setViewModal] = useState(false);

    const role = sessionStorage.getItem("role");

    const recordsPerPage = 5;

    useEffect(() => {

        api.get(
        "case/"
        )
        .then(response => {
        setCases(response.data);
        })
        .catch(error => {
        console.log(error);
        });

    }, []);

    const filteredProducts = Case.filter(product =>
        String(product.partNo)
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentRecords = filteredProducts.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(
        filteredProducts.length / recordsPerPage
    );

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }



    const exportToExcel = async () => {

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Case Numbers Report");

        // =====================================================
        // COMPANY TITLE
        // =====================================================

        worksheet.mergeCells("A1:F1");
        worksheet.getCell("A1").value = "SYMPHONY TECHNOLOGIES";

        worksheet.getCell("A1").font = {
            bold: true,
            size: 20,
            color: { argb: "3454D1" }
        };

        worksheet.getCell("A1").alignment = {
            horizontal: "center"
        };


        worksheet.mergeCells("A2:F2");
        worksheet.getCell("A2").value = "CASE NUMBERS REPORT";

        worksheet.getCell("A2").font = {
            bold: true,
            size: 16
        };

        worksheet.getCell("A2").alignment = {
            horizontal: "center"
        };

        worksheet.mergeCells("A4:F4");
        worksheet.getCell("A4").value =
            `Generated: ${new Date().toLocaleDateString()}`;

        worksheet.getCell("A4").alignment = {
            horizontal: "center"
        }

        worksheet.getCell("A4").font = {
            italic: true
        };



        // =====================================================
        // TABLE HEADERS
        // =====================================================

        
        worksheet.columns = [

            {  key: "caseNo", width: 18 },

            { key: "partNo", width: 18 },

            { key: "description", width: 41 },

            { key: "quantity", width: 10 },

            { key: "Delivered_to", width: 16 },

            { key: "dateSupplied", width: 16 }

        ];

        // Start table on row 6

        worksheet.addRow([]);   // blank row (row 5)

        worksheet.addRow([
            "Case Number",
            "Part Number",
            "Description",
            "Quantity",
            "Delivered To",
            "Date Received"
        ])

        const headerRow = worksheet.getRow(6);

        headerRow.font = {
            bold: true,
            color: { argb: "FFFFFF" }
        };

        headerRow.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "3454D1" }
        };


        // =====================================================
        // DATA
        // =====================================================
        
        Case.forEach(product => {

            worksheet.addRow({

                partNo: product.partNo,

                caseNo: product.caseNo,

                description: product.description,

                quantity: product.quantity,

                Delivered_to: product.Delivered_to,

                dateSupplied: product.dateSupplied

            });

        });



        // =====================================================
        // BORDERS
        // =====================================================

        worksheet.eachRow((row, rowNumber) => {

            if (rowNumber >= 6) {

                row.eachCell(cell => {

                    cell.border = {
                        top: { style: "thin" },
                        left: { style: "thin" },
                        bottom: { style: "thin" },
                        right: { style: "thin" }
                    };

                });

            }

        });



        // =====================================================
        // DOWNLOAD
        // =====================================================

        const buffer = await workbook.xlsx.writeBuffer();

        saveAs(
            new Blob([buffer]),
            "Case_Report.xlsx"
        );

    };    

    const exportToPDF = async () => {

        // =====================================
        // COMPANY TITLE
        // =====================================
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.setTextColor(52, 84, 209);
        doc.setFont("helvetica", "bold");
        doc.text("SYMPHONY TECHNOLOGIES", 110, 18, {
            align: "center"
        });

        doc.setFontSize(15);
        doc.setTextColor(0, 0, 0);
        doc.text("CASE NUMBERS REPORT", 110, 27, {
            align: "center"
        });

        doc.setFontSize(11);
        doc.setFont("helvetica", "italic");

        doc.text(
            `Generated: ${new Date().toLocaleDateString()}`,
            14,
            42
        );

        // Horizontal line

        doc.line(14, 46, 196, 46);

        // =====================================
        // TABLE
        // =====================================

        autoTable(doc, {

            startY: 60,

            head: [[
                "Case Number",
                "Part Number",
                "Description",
                "Quantity",
                "Delivered To",
                "Date Received"
            ]],

            body: Case.map(product => [

                product.partNo,

                product.caseNo,

                product.description,

                product.quantity,

                product.Delivered_to,

                product.dateSupplied.split("T")[0]

            ]),

            headStyles: {

                fillColor: [52, 84, 209],

                textColor: [255,255,255],

                halign: "center"

            },

            bodyStyles: {

                halign: "center"

            },

            alternateRowStyles: {

                fillColor: [245,245,245]

            }

        });

        // =====================================
        // SAVE
        // =====================================

        doc.save("Case_Report.pdf");
    };

    const deleteProduct = async (caseNo) => {

        const confirmed = window.confirm(
            `Delete ${caseNo}?`
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/Delete/${caseNo}/`
            );

            setCases(
                Case.filter(
                    product => product.caseNo !== caseNo
                )
            );

            alert("Deleted successfully");

        } catch (error) {

            console.log(error.response?.data);

        }
    };

    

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
                className="excel-btn"
                style={{marginRight: "10px"}}
                onClick={exportToExcel}>
                    Export As Excel
                </button>

                <button 
                className="pdf-btn"
                style={{marginRight: "10px"}}
                onClick={exportToPDF}>
                    Export As PDF
                </button> 

                {role === "admin" && (
                <button 
                className="primary-btn"
                style={{marginRight: "10px"}}
                onClick={ () => 
                    setShowModal(true)
                }> 
                        + Add Case
                </button>
                )}

                {showModal && (
                    <AddCase 
                    onClose={() => setShowModal(false)}
                    Cases={Case}
                    setCases={setCases}
                    />
                )}
            </div>
        </div>
        
        <div className="case-card">
            <div className="case-top">

                <div className="search-box">
                    <FontAwesomeIcon icon={faMagnifyingGlass} 
                    className="img"/>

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
                        <th >Case No</th>

                        <th>Part No</th>

                        <th >Date supplied</th>
                        
                        <th >Quantity</th>

                        <th>Delivered To</th>
                        
                        {role === "admin" && (
                        <th> actions</th>
                        )}
                    </tr>
                </thead>

                <tbody>
                    {currentRecords.length > 0 ? (

                        currentRecords.map((item) => (

                            <tr key={item.caseNo}>
                                <td>{item.caseNo}</td>
                                <td>{item.partNo}</td>
                                <td>{item.dateSupplied}</td>
                                <td>{item.quantity}</td>
                                <td>{item.Delivered_to}</td>

                                {role === "admin" && (
                                <td>
                                    <div
                                    style={{ marginRight: "10px" }}
                                    className="tooltip-container">
                                        <button
                                        className="action-btn"
                                            onClick={() => deleteProduct(item.caseNo)}
                                        >
                                            🗑️
                                        </button>
                                        <span className="tooltip-text">Delete</span>
                                    </div>

                                    <div className="tooltip-container">

                                        <button
                                            className="action-btn"
                                            onClick={() => {
                                                setSelectedProduct(item);
                                                setViewModal(true);
                                            }}
                                        >
                                            ✏️
                                        </button>

                                        <span className="tooltip-text">
                                            Modify
                                        </span>

                                        {viewModal &&(
                                            <ModifyCase
                                            onClose={() => setViewModal(false)}
                                            selectedProduct={selectedProduct}
                                            setCases={setCases}
                                            />
                                        )}

                                    </div>


                                </td>
                                )}

                            </tr>

                            )) 
                        ): (
                            <tr>
                            <td colSpan={role === "admin" ? 8 : 7}>
                                No records found.
                            </td>
                        </tr>
                        )
                    }
                </tbody>
            </table>
            
            {totalPages > 1 &&(
            <div className="pagination">
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className="previous"
                >
                    &lt;
                </button>

                {pageNumbers.map((page) => (
                    <button
                        key={page}
                        className={currentPage === page ? "active" : ""}
                        onClick={() => setCurrentPage(page)}
                    >
                        {page}
                    </button>
                ))}

                <button
                className="next"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                >
                    &gt;
                </button>
            </div>
            )}
        </div>
    </div>
    </>)
}

export default CaseNo