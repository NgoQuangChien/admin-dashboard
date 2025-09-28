import React from 'react'
import ProfileHeader from './ProfileHeader'
import '../styles/Profile.css'
import userImage from '../assets/image/teacher1.jpg'
import { BiBook, BiDotsVerticalRounded } from 'react-icons/bi'

const courses = [
    {
      title:"HTML/CSS",
       durattion:"2 Months",
       icon: <BiBook/>
    },

    {
      title:"JavaScript",
       durattion:"2 Months",
       icon: <BiBook/>
    },

    {
      title:"ReactJS",
       durattion:"2 Months",
       icon: <BiBook/>
    },

    {
      title:"NodeJS",
       durattion:"2 Months",
       icon: <BiBook/>
    },
]

export default function Profile (){
  return (
    <div className='profile'>
        <ProfileHeader />

        <div className="user-profile">
            <div className="user-detail">
                <img src={userImage} alt="User Image" />
                <h3 className="user-name">Mr.David</h3>
                <span className='profession'>Teacher</span>
            </div>
            <div className="user-courses">
                {courses.map((course) => (
                    <div className="course">
                        <div className="course-detail">
                            <div className="course-cover">
                                {course.icon}
                            </div>
                            <div className="course-name">
                                <h5 className='title'>{course.title}</h5>
                                <span className='duration'>{course.durattion}</span>
                            </div>
                        </div>
                        <div className="action"><BiDotsVerticalRounded /></div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}
