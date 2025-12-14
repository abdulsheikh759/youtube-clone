import React from 'react'
import SideBar from './SideBar'
import RightPart from './RightSideBar/RightPart'
import { Outlet } from 'react-router-dom'

const Body = () => {
  return (
     <div className='flex mt-20 '>
        <SideBar />
       <div className='ml-10'>
         <Outlet/>
       </div>
        {/* <RightPart /> */}
      </div>
  )
}

export default Body 