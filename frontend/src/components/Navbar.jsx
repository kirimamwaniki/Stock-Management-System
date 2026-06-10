import "../css/navbar.css"

function Navbar() {
  return (
    <div className="nav-body">
      <h2>Inventory System</h2>

      <div className="search-div">
        <form className="search-container">
          <input type="text"  placeholder="Search product.. " className="search-input"/>
          <button type="submit" className="search-btn">search</button>
        </form>
      </div>
      
    </div>
  );
}

export default Navbar;