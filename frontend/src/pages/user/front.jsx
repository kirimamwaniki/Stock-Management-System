import searchIcon from "../../assets/search.png"
import "../../css/homepage.css";
import "../../css/pageNumber.css";
import axios from "axios"
import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";

function HomePage(){

    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const recordsPerPage = 5;

    useEffect( () =>{
        axios.get("http://127.0.0.1:8000/api/productList")
        .then( Response =>{
            setProducts(Response.data)
        }) .catch(error => {
            console.error("error fetching data", error);
        });
    }, []);


    const filteredProducts = products.filter(product =>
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

    return(
        <section>
            <Navbar />
            <div className="main-div">

                <div className="centered-div">
                    <p>PRODUCTS</p>

                    <div className="data-div">

                        <div className="nav-data">
                            <div className="search-div">
                                
                                <input type="text" 
                                value={searchTerm}
                                onChange={
                                    (e) =>{
                                        setSearchTerm(e.target.value);
                                        setCurrentPage(1);
                                }}
                                placeholder="search item per part no .."/>
                            </div>

                            <div className="button">
                                <button className="export">
                                    EXPORT
                                </button>
                                
                            </div>
                        </div>

                        <table>
                            <thead>
                                <tr>
                                    <th>Part No</th>
                                    <th>Shelf No</th>
                                    <th>Floor</th>
                                    <th>Description</th>
                                    <th>Brand</th>
                                    <th>quantity</th>

                                </tr>
                            </thead>

                            <tbody>
                                {currentRecords.map( (product) => (
                                    <tr>
                                    <td>{product.partNo}</td>
                                    <td>{product.shelfNo}</td>
                                    <td>{product.floor}</td>
                                    <td>{product.description}</td>
                                    <td>{product.brand}</td>
                                    <td>{product.quantity}</td>
                                </tr>
                                ))}
                                
                            </tbody>
                        </table>

                        <div className="pagination">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(currentPage - 1)}
                                className="previous"
                            >
                                Previous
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
                                Next
                            </button>
                        </div>

                    </div>
                </div>
            </div>

        </section>
    )
}

export default HomePage