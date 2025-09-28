import React from 'react'
import "../styles/TeacherList.css"
import Image1 from '../assets/image/teacher1.jpg'
import { BiDotsVerticalRounded } from 'react-icons/bi'

const teachers = [
    {
        id: 1,
        image: Image1,
        name: "Mr. David",
        duration: "2 years",
        cost: "$200"
    },

    {
        id: 1,
        image: Image1,
        name: "Mr. David",
        duration: "2 years",
        cost: "$200"
    },

    {
        id: 1,
        image: Image1,
        name: "Mr. David",
        duration: "2 years",
        cost: "$200"
    },


    {
        id: 1,
        image: Image1,
        name: "Mr. David",
        duration: "2 years",
        cost: "$200"
    },

    {
        id: 1,
        image: Image1,
        name: "Mr. David",
        duration: "2 years",
        cost: "$200"
    },
];
export default function TeacherList () {
  return (
    <div className='teacher-list'>
        <div className="list-header">
            <h2>Teacher</h2>
            <select>
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
            </select>
        </div>

        <div className="list-container">
            {teachers.map((teacher) => (
                <div className="list">
                    <div className="teacher-details">
                        <img src={teacher.image} alt={teacher.name} />
                        <h2>{teacher.name}</h2>
                    </div>
                    <span>{teacher.duration}</span>
                    <span>{teacher.cost}/h</span>
                    <span className='teacher-todo'><BiDotsVerticalRounded/></span>          
                </div>
            ))} 
        </div>
    </div>
  )
}
