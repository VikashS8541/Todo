import React, { useState } from 'react'
import Search from './Search'
import TodoList from './TodoList'
import AddNewList from './AddNewList'
import Empty from './Empty'

const MainTodo = () => {

// Search Filter State
const [searchItem , setSearchItem] = useState("");

// Filter for status
const [statusItem , setStatusItem] = useState("All");


  return (
    <section className='todo-main-container h-screen flex items-center justify-start py-10 mx-auto w-[750px] flex-col'>
        <h1 className='text-3xl font-semibold mb-4'>Todo List</h1>
        <Search setSearchItem ={setSearchItem} statusItem={statusItem} setStatusItem={setStatusItem}/>
        <TodoList searchItem={searchItem} statusItem={statusItem}/>
    </section>
  )
}

export default MainTodo