import React from 'react'
import RightTopNavbar from './RightTopNavbar'
import VideosPart from './VideosPart'
import { useSelector } from 'react-redux'

const RightPart = () => {
   const open = useSelector((store)=>store.app.open)
  return (
    <div className={`${open ? 'p-3 py-1 overflow-hidden  w-5xl' : 'w-6xl ml-7 px-3'}`}>
        <RightTopNavbar/>
        <VideosPart/>
    </div>
  )
}

export default RightPart