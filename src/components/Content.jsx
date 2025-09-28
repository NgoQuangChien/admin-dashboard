import React from 'react'
import ContentHeader from './ContentHeader'
import Card from './Card'
import TeacherList from './TeacherList'
import '../styles/content.css'
export default function Content(){
  return (
    <div className='content'>
        <ContentHeader/>
        <Card/>
        <TeacherList/>
    </div>
  )
}
