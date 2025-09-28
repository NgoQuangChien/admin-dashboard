import React from 'react'
import { BiBuilding, BiLogoAndroid, BiLogoHtml5 } from 'react-icons/bi'

const courses = [
    {
        title: "Web Development",
        duration: "2 months",
        icon: <BiLogoHtml5/>
    },

    {
        title: "App Development",
        duration: "2 months",
        icon: <BiLogoAndroid/>
    },
    
    {
        title: "UI/UX Design",
        duration: "2 Hours",
        icon: <BiBuilding/>
    }
]

export default function Card() {
  return (
    <div className='card-container'>
        {courses.map((item) => (
            <div className="card">
                <div className="card-cover">
                    {item.icon}
                </div>
                <div className="card-title">
                    <h2>{item.title}</h2>
                </div>
            </div>
        ))}
    </div>
  )
}
