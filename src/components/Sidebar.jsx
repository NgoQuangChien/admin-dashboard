import React from 'react'
import {BiBookAlt, BiHome, BiTask, BiMessage, BiSolidReport, BiStats, BiHelpCircle} from 'react-icons/bi'
import '../styles/sidebar.css'
export default function Sidebar () {
  return (
    <div className='menu'>
        <div className="logo">
            <BiBookAlt className='logo-icon'/>
            <h2>EduFlex</h2>
        </div>

        <div className="menu-list">
            <a href="#" className="item active">
                <BiHome className='icon'/>
                Dashboard
            </a>

            <a href="#" className="item">
                <BiTask className='icon'/>
                Assignment
            </a>

            <a href="#" className="item">
                <BiSolidReport className='icon'/>
                Report
            </a>

            <a href="#" className="item">
                <BiStats className='icon'/>
                Stats
            </a>

            <a href="#" className="item">
                <BiMessage className='icon'/>
                Meesage
            </a>

            <a href="#" className="item">
                <BiHelpCircle className='icon'/>
                Help
            </a>
        </div>
        
    </div>
  )
}

