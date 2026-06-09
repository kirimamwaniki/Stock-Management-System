function Navbar() {
  return (
    <nav>
      <h2>Inventory System</h2>

      <form className="search-form">
        <input type="text"  placeholder="Search product.. "/>
        <button type="submit" className="search-btn">search</button>
      </form>
    </nav>
  );
}

export default Navbar;