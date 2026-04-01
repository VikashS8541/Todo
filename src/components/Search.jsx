import React, { useEffect, useState } from "react";
import { MdNightlight } from "react-icons/md";
import  searchIcon  from "../assets/search-icon.svg";
import { MdOutlineLightMode } from "react-icons/md";

const Search = ({setSearchItem , statusItem , setStatusItem}) => {

// Const day to night state

const [toggleMode , setToggleMode] = useState(false);


// To handle the background bg while toggling the effect
useEffect(()=> {
  document.body.classList.toggle("dark",toggleMode);
},[toggleMode])


// Local Search State
const [localSearch , setLocalSearch] = useState("");


// Debounce effect
useEffect(()=>{
  const timer = setTimeout(()=>{
    setSearchItem(localSearch);
  },300);

  return () => clearTimeout(timer);
},[localSearch])



  return (
    <section className="search-field w-full">
      <div className="search-box flex items-center justify-start gap-4">
        <div
          className="flex items-center justify-start gap-4 flex-1"
        >
          <div className="search-input flex items-center justify-start gap-4 w-full">
            <input
              type="text"
              placeholder="Search Note..."
              className="w-full text-black"
              value={localSearch}
              onChange={(e)=> setLocalSearch(e.target.value)}
            />
            <img src={searchIcon} alt="Search Icon" />
          </div>
          <div className="filter-box">
            <select value={statusItem} onChange={(e)=> setStatusItem(e.target.value)} name="category" id="category">
              <option value="All">All</option>
              <option value="Completed">Completed</option>
               <option value="In Progress">In Progress</option>
              <option value="Backlog">Backlog</option>
            </select>
          </div>
        </div>
        <div className="mode-toggle flex items-center justify-center" onClick={()=> setToggleMode(!toggleMode)}>
          {toggleMode ? <MdOutlineLightMode /> : <MdNightlight />}
        </div>
      </div>
    </section>
  );
};

export default Search;
