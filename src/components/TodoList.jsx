import React, { useEffect, useState } from "react";
import { GoPencil } from "react-icons/go";
import { MdOutlineDelete } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import AddNewList from "./AddNewList";
import EditList from "./EditList";
import Empty from "./Empty";

const TodoList = ({ searchItem, statusItem }) => {
  // State for plus icon to open popup
  const [PopUpOpen, setPopUpOpen] = useState(false);

  // Popup Open Function
  function openPopUpBox() {
    setPopUpOpen(true);
  }

  // Popup Close Function
  function closePopUpBox() {
    setPopUpOpen(false);
  }

  // Status Update , i.e Completed , In Progress and Backlog
  const [status, setStatus] = useState("All");

  // Status Color update function
  function statusColor(status) {
    switch (status) {
      case "Completed":
        return "text-green-500";
      case "In Progress":
        return "text-yellow-500";
      case "Backlog":
        return "text-red-500";
      default:
        return "text-gray-500";
    }
  }

  // List to store the inputData in the li and  Data Intial Check karne may ki localStorage may hai ki nahi.
  const [listItem, setListItem] = useState(() => {
    try {
      const saveData = localStorage.getItem("todoList");
      return saveData ? JSON.parse(saveData) : [];
    } catch (error) {
      console.error("Error parsing localStorage", error);
      return [];
    }
  });

  // Data localStorage may set karna hai.
  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(listItem));
  }, [listItem]);

  // Add new Items Function for th getting the inputText from the child i.e AddNewList.jsx
  function addNewItem(text) {
    // This is String way, the better and best approach according to production is an object way.
    // setListItem([...listItem, text]);

    // Check the text is duplication or not
    const cleanText = text.trim();

    // Check duplicate
    const duplicateText = listItem.some(
      (item) => item.userText.toLowerCase() === cleanText.toLowerCase(),
    );

    if (duplicateText) {
      alert("Text already Exist");
      return;
    }

    // Empty Text bhi block karna hai
    if (!cleanText) {
      alert("Text can't be empty");
      return;
    }

    // Add new text if the text is not duplicate
    // Object way
    const addItem = {
      id: Date.now(), // Unique id Generate
      userText: text, // user input text
      completed: false, // default value
      status: status, // status about the task
    };
    setListItem([...listItem, addItem]);
  }

  // Delete item Functionality
  function deleteItem(id) {
    setListItem(listItem.filter((item) => item.id !== id));
  }

  // Checkbox to check task is completed or not.
  function toggleComplete(id) {
    setListItem(
      listItem.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  // Edit Functionality kay liya state bana rahe hai.
  const [editId, setEditId] = useState(null); // compare the old id with the new edit text id
  const [editText, setEditText] = useState(""); // update the existing text with the new text.
  const [editPopUp, setEditPopUp] = useState(false); // To open and close the existing poup
  const [editStatus, setEditStatus] = useState("All");
  // Pop Up for the existing text
  function editPopupTextOpen() {
    setEditPopUp(true);
  }

  function editPopupTextClose() {
    setEditPopUp(false);
  }

  // Function for the updatedText , jo text edit kiya hai uska content kya update karna hai.
  function updateHandleText() {
    // some use to check the items
    // Check the text are not same entered
    const duplicateSameEditText = listItem.some(
      (item) => item.id !== editId &&
item.userText === editText &&
item.status === editStatus,
    );

    if (duplicateSameEditText) {
      alert("Same Text are not saved, please update the new text");
      return;
    } else {
      setListItem(
        listItem.map((item) =>
          item.id === editId
            ? { ...item, userText: editText, status: editStatus }
            : item,
        ),
      );
    }

    setEditId(null);
    setEditText("");
    editPopupTextClose();
  }

  // Function for HandleEdit Text , i.e kon sa text edit karna hai
  function handleEditText(item) {
    setEditText(item.userText);
    setEditId(item.id);
    setEditStatus(item.status);
    editPopupTextOpen();
  }

  // Filter compare with search functionality
  const filterList = listItem.filter((item) => {

    // Match Search Text
    const matchText  = item.userText.toLowerCase().includes(searchItem.toLowerCase());

    // Match status 
    const matchStatus = statusItem === "All" || item.status === statusItem;

    return matchText && matchStatus;
  });

  return (
    <section className="lists w-full my-7 flex flex-col h-full">
      {filterList.length === 0 ? (
        <Empty />
      ) : (
        <ul className="py-6 px-6 rounded-md border border-[#6C63FF] flex flex-col gap-4 w-full">
          {/* Calling the object way values using object method */}
          {filterList.map((item) => (
            <li key={item.id}>
              <div className="text-content flex items-center justify-start flex-1 gap-2">
                <input
                  checked={item.completed}
                  onChange={() => toggleComplete(item.id)}
                  type="checkbox"
                />
                <p className={item.completed ? "line-through opacity-50" : ""}>
                  {item.userText}
                </p>
                <span
                  className={`${statusColor(item.status)} text-xs mt-1 ml-2`}
                >
                  {item.status}
                </span>
              </div>
              <div className="edit-delete-icon flex items-center justify-start gap-2">
                <GoPencil
                  onClick={() => handleEditText(item)}
                  className="edit"
                />
                <MdOutlineDelete
                  onClick={() => deleteItem(item.id)}
                  className="delete"
                />
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="add-list-icon mt-auto ml-auto" onClick={openPopUpBox}>
        <FaPlus />
      </div>

      {/* Condtional Rendering while add new text and updated state in addnew list jsx. */}
      {PopUpOpen && (
        <AddNewList
          onClose={closePopUpBox}
          onAdd={addNewItem}
          status={status}
          setStatus={setStatus}
        />
      )}

      {/* Conditional Rendering while edit the text and pass the props to the editList.jsx*/}
      {editPopUp && (
        <EditList
          onClose={editPopupTextClose}
          editText={editText}
          setEditText={setEditText}
          updateText={updateHandleText}
          editStatus={editStatus}
          setEditStatus={setEditStatus}
        />
      )}
    </section>
  );
};

export default TodoList;
