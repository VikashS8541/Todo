import React, { useState } from "react";

const AddNewList = ({ onClose, onAdd , status , setStatus}) => {
  // Get the text input
  const [inputText, setInputText] = useState("");

  return (
    <div className="overlay-popup">
      <div className="popup-new-list-box flex flex-col h-100 w-full">
        <h2 className="text-2xl text-center text-black mb-4 font-bold uppercase">
          New Note
        </h2>
        <input
          type="text"
          placeholder="Enter New Note..."
          className="text-black"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
         <select value={status} onChange={(e)=> setStatus(e.target.value)} name="category" className="mt-4" id="category">
              <option disabled value="All">All</option>
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Backlog">Backlog</option>
            </select>
        <div className="button flex items-center justify-between w-full mt-auto">
          <button onClick={onClose} className="bg-transparent text-[#252525]">
            Cancel
          </button>
          <button
            onClick={() => {
              onAdd(inputText);
              onClose();
            }}
            className="bg-[#6C63FF] text-white"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewList;
