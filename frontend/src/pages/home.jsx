import "../css/home.css";
import "../css/pageNumber.css";

import profileIcon from "../assets/profile.png";
import logo from "../assets/symphony.jpeg";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import Navbar from '../components/Navbar';
import AddInventory from "./addInventory";
import InventoryList from "../components/inventoryList";
import Modification from "./modifyPart";
import api from "../api/axiosInstances";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
 

function Home() {


    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModalAdd, setShowModalAdd] = useState(false);
    const [companies, setCompanies] = useState([]);

    const role = sessionStorage.getItem("role");

    useEffect(() => {
        api.get(
            'company/'
        ).then(response => {
            setCompanies(response.data)
        }).catch(error => {
            console.log(error);
            
        })
    }, []);
    
    useEffect(() => {

        const token = localStorage.getItem(
            "access"
        )

        api.get(
        "products/",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        )
        .then(response => {
        setProducts(response.data);
        })
        .catch(error => {
        console.log(error);
        });

    }, []);


    const filteredProducts = products.filter(
        product =>
            product.partNo
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
    );

    const exportToExcel = async () => {

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Inventory Report");

        // =====================================================
        // COMPANY TITLE
        // =====================================================

        worksheet.mergeCells("A1:G1");
        worksheet.getCell("A1").value = "SYMPHONY TECHNOLOGIES";

        worksheet.getCell("A1").font = {
            bold: true,
            size: 20,
            color: { argb: "3454D1" }
        };

        worksheet.getCell("A1").alignment = {
            horizontal: "center"
        };


        worksheet.mergeCells("A2:G2");
        worksheet.getCell("A2").value = "INVENTORY REPORT";

        worksheet.getCell("A2").font = {
            bold: true,
            size: 16
        };

        worksheet.getCell("A2").alignment = {
            horizontal: "center"
        };

        worksheet.mergeCells("A4:G4");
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

            {  key: "partNo", width: 18 },

            { key: "box_ID", width: 12 },

            { key: "description", width: 41 },

            { key: "brand", width: 8 },

            { key: "quantity", width: 10 },

            { key: "floor", width: 12 },

            { key: "dateReceived", width: 16 }

        ];

        // Start table on row 6

        worksheet.addRow([]);   // blank row (row 5)

        worksheet.addRow([
            "Part Number",
            "Box",
            "Description",
            "Brand",
            "Quantity",
            "Floor",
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
        
        products.forEach(product => {

            worksheet.addRow({

                partNo: product.partNo,

                box_ID: product.box_ID,

                description: product.description,

                brand: product.brand,

                quantity: product.quantity,

                floor: product.floor,

                dateReceived: product.dateReceived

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
            "Inventory_Report.xlsx"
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
        doc.text("INVENTORY REPORT", 110, 27, {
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
                "Part No",
                "Box",
                "Description",
                "Brand",
                "Quantity",
                "Floor",
                "Date Received"
            ]],

            body: products.map(product => [

                product.partNo,

                product.box_ID,

                product.description,

                product.brand,

                product.quantity,

                product.floor,

                product.dateReceived.split("T")[0]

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

        doc.save("Inventory_Report.pdf");

    };

    return(
    <>
    <Navbar />
    <div className="inventory-page">
        
        <div className="page-header">

            <div>
                <h1>Inventory</h1>
                <p>Manage products and stock.</p>
            </div>
            
            <div className="header-buttons">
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
                    <button className="primary-btn"
                    onClick={() => {
                        setShowModalAdd(true);
                    }}>
                        + Add Inventory
                    </button>
                )}


                {showModalAdd && (
                <AddInventory
                    onClose={() => setShowModalAdd(false)}
                    setProducts = {setProducts}
                    products={products}
                />
                )}

            </div>

        </div>

        <div className="inventory-card">

            <div className="inventory-top">

                <div className="search-box">
                    <FontAwesomeIcon icon={faMagnifyingGlass} 
                    className="img"/>

                    <input 
                    type="text" 
                    placeholder="Search product.. " 
                    value={searchTerm}
                    onChange={ (e) => 
                        setSearchTerm(e.target.value)
                    }
                    />
                </div>
                
            </div>
            
            <InventoryList
                products={filteredProducts}
                setProducts={setProducts}
                setShowModal={setShowModal}
                setSelectedProduct={setSelectedProduct} 
            />

            {showModal && (
            <Modification
                product={selectedProduct}
                onClose={() => setShowModal(false)}
                setProducts={setProducts}
                companies={companies}
            />
            )}

        </div>

    </div>
    </>) 
}

export default Home