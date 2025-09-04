import { useState } from "react";
import "./SearchBar.css";


function SearchBar({onSubmit}) {
  const [text, setText]= useState("");
  const onInputChange = (event) => {
    event.preventDefault();
    setText(event.target.value);

  };
  const handleFormSubmit = (event) => {
    event.preventDefault();
    onSubmit(text); 
    setText(""); 
  };
  return (
    <div className="search-bar-container">
      <label className="text-search-bar">Images for everyone!</label>
      <form  onSubmit={handleFormSubmit}>
        <input className="search-bar" type="text" placeholder="Search..." onChange={onInputChange} value={text}  />
      </form>
      
    </div>
  );
}
export default SearchBar;