function SearchBar() {
    return (
      <div className="search-container">
        <label htmlFor="search">ค้นหาที่เที่ยว</label>
        <input
          id="search"
          type="text"
          placeholder="หาที่เที่ยวแล้วไปกัน ..."
        />
      </div>
    );
  }
  
  export default SearchBar;