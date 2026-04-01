import React from 'react'
import DayEmptyIcon from "../assets/day-empty-icon.svg";

const Empty = () => {
  return (
    <section className="mt-auto empty-list flex items-center justify-center flex-col">
        <div className="image">
            <img src={DayEmptyIcon} alt="day-empty-icon" />
        </div>
        <p className='mt-2 text-2xl font-bold'>Add New Note , The List is Empty Now.</p>
    </section>
  )
}

export default Empty