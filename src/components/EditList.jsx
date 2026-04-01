import React, { useState } from "react";

const EditList = ({ onClose, editText, setEditText, updateText , editStatus , setEditStatus}) => {
  return (
    <div className="overlay-popup">
      <div className="popup-new-list-box flex flex-col h-100 w-full">
        <h2 className="text-2xl text-black text-center mb-4 font-bold uppercase">
          Edit Note
        </h2>
        <input
          type="text"
          className="text-black"
          placeholder="Update the existing note text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
         <select value={editStatus} onChange={(e)=> setEditStatus(e.target.value)} name="category" className="mt-4" id="category">
              <option disabled value="All">All</option>
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Backlog">Backlog</option>
            </select>
        <div className="button flex items-center justify-between w-full mt-auto">
          <button onClick={onClose} className="bg-transparent text-[#252525]">
            Cancel
          </button>
          <button onClick={()=>{
            if(!editText.trim()) return;  // Here if not any text edit or update its return the existing value.
            updateText();
            onClose();
          }} className="bg-[#6C63FF] text-white">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditList;
